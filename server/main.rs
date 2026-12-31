use std::{fs, io::Write, net::TcpListener};

/// Serves the list of products, for local trials only.
fn main() -> std::io::Result<()> {
    let listener = TcpListener::bind("127.0.0.1:8080")?;
    for stream in listener.incoming() {
        let body = fs::read_to_string("data/products.json")?;
        write!(stream?, "HTTP/1.1 200 OK\r\nContent-Length: {}\r\n\r\n{body}", body.len())?;
    }
    Ok(())
}
