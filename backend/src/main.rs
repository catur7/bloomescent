mod catalog;

use std::{env, error::Error, sync::Arc};

use axum::{
    Json, Router,
    body::Bytes,
    extract::{Path, State},
    http::{HeaderValue, StatusCode, header},
    response::{IntoResponse, Response},
    routing::get,
};
use catalog::Product;
use serde_json::json;

struct CatalogState {
    products: Vec<Product>,
    list_json: Bytes,
}

type SharedCatalog = Arc<CatalogState>;

const CATALOG_CACHE_CONTROL: HeaderValue = HeaderValue::from_static("public, max-age=300");

impl CatalogState {
    fn from_products(products: Vec<Product>) -> Result<Self, serde_json::Error> {
        let list_json = Bytes::from(serde_json::to_vec(&products)?);
        Ok(Self {
            products,
            list_json,
        })
    }
}

#[tokio::main]
async fn main() -> Result<(), Box<dyn Error>> {
    let host = env::var("HOST").unwrap_or_else(|_| "127.0.0.1".into());
    let port = env::var("PORT").unwrap_or_else(|_| "8080".into());
    let address = format!("{host}:{port}");
    let listener = tokio::net::TcpListener::bind(&address).await?;
    let state = Arc::new(CatalogState::from_products(catalog::load()?)?);

    println!("Bloomé catalog API listening on {}", listener.local_addr()?);
    axum::serve(listener, app(state))
        .with_graceful_shutdown(shutdown_signal())
        .await?;
    Ok(())
}

async fn shutdown_signal() {
    let ctrl_c = async {
        let _ = tokio::signal::ctrl_c().await;
    };

    #[cfg(unix)]
    let terminate = async {
        if let Ok(mut signal) =
            tokio::signal::unix::signal(tokio::signal::unix::SignalKind::terminate())
        {
            signal.recv().await;
        }
    };

    #[cfg(not(unix))]
    let terminate = std::future::pending::<()>();

    tokio::select! {
        _ = ctrl_c => {},
        _ = terminate => {},
    }
}

fn app(state: SharedCatalog) -> Router {
    Router::new()
        .route("/healthz", get(|| async { StatusCode::NO_CONTENT }))
        .route("/api/v1/products", get(list_products))
        .route("/api/v1/products/{slug}", get(get_product))
        .with_state(state)
}

async fn list_products(State(state): State<SharedCatalog>) -> Response {
    (
        [
            (
                header::CONTENT_TYPE,
                HeaderValue::from_static("application/json"),
            ),
            (header::CACHE_CONTROL, CATALOG_CACHE_CONTROL),
        ],
        state.list_json.clone(),
    )
        .into_response()
}

async fn get_product(
    State(state): State<SharedCatalog>,
    Path(slug): Path<String>,
) -> Response {
    match state.products.iter().find(|product| product.slug == slug) {
        Some(product) => (
            [(header::CACHE_CONTROL, CATALOG_CACHE_CONTROL)],
            Json(product.clone()),
        )
            .into_response(),
        None => (
            StatusCode::NOT_FOUND,
            Json(json!({ "error": "Product not found" })),
        )
            .into_response(),
    }
}

#[cfg(test)]
mod tests {
    use axum::{
        body::{Body, to_bytes},
        http::Request,
    };
    use tower::ServiceExt;

    use super::*;

    fn test_app() -> (Router, Vec<Product>) {
        let products = catalog::load().unwrap();
        let state = Arc::new(CatalogState::from_products(products.clone()).unwrap());
        (app(state), products)
    }

    #[tokio::test]
    async fn healthz_returns_no_content() {
        let (router, _) = test_app();
        let response = router
            .oneshot(Request::get("/healthz").body(Body::empty()).unwrap())
            .await
            .unwrap();

        assert_eq!(response.status(), StatusCode::NO_CONTENT);
    }

    #[tokio::test]
    async fn serves_the_shared_catalog_over_http() {
        let (router, products) = test_app();
        let response = router
            .oneshot(
                Request::get("/api/v1/products")
                    .body(Body::empty())
                    .unwrap(),
            )
            .await
            .unwrap();

        assert_eq!(response.status(), StatusCode::OK);
        assert_eq!(
            response.headers().get(header::CONTENT_TYPE).unwrap(),
            "application/json"
        );
        assert!(response.headers().contains_key(header::CACHE_CONTROL));
        let body = to_bytes(response.into_body(), 16 * 1024).await.unwrap();
        let payload: Vec<Product> = serde_json::from_slice(&body).unwrap();
        assert_eq!(payload, products);
        assert!(!payload.is_empty());
        assert!(payload.iter().all(|product| product.price_idr > 0));
    }

    #[tokio::test]
    async fn gets_single_product_by_slug() {
        let (router, products) = test_app();
        let expected = &products[0];
        let response = router
            .oneshot(
                Request::get(format!("/api/v1/products/{}", expected.slug))
                    .body(Body::empty())
                    .unwrap(),
            )
            .await
            .unwrap();

        assert_eq!(response.status(), StatusCode::OK);
        assert!(response.headers().contains_key(header::CACHE_CONTROL));
        let body = to_bytes(response.into_body(), 16 * 1024).await.unwrap();
        let payload: Product = serde_json::from_slice(&body).unwrap();
        assert_eq!(payload, *expected);
    }

    #[tokio::test]
    async fn returns_not_found_for_unknown_slug() {
        let (router, _) = test_app();
        let response = router
            .oneshot(
                Request::get("/api/v1/products/does-not-exist")
                    .body(Body::empty())
                    .unwrap(),
            )
            .await
            .unwrap();

        assert_eq!(response.status(), StatusCode::NOT_FOUND);
    }
}
