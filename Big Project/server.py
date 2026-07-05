import http.server
import socketserver
import mimetypes
import sys

PORT = 8000

# Force correct MIME type mapping for CSS and JS to fix Windows Registry issues
mimetypes.init()
mimetypes.add_type('text/css', '.css')
mimetypes.add_type('application/javascript', '.js')

class MyHandler(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        # Disable caching for easier debugging
        self.send_header('Cache-Control', 'no-store, no-cache, must-revalidate')
        super().end_headers()

# Kill running servers on port 8000 if they exist by catching OSError
try:
    with socketserver.TCPServer(("", PORT), MyHandler) as httpd:
        print(f"Server started on http://localhost:{PORT}")
        httpd.serve_forever()
except Exception as e:
    print(f"Error starting server: {e}", file=sys.stderr)
    sys.exit(1)
