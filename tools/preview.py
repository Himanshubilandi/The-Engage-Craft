"""Local preview with the same extensionless URLs as production."""
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import sys

class Site(SimpleHTTPRequestHandler):
    def translate_path(self, path):
        original = super().translate_path(path)
        if Path(original + '.html').is_file():
            return original + '.html'
        return original

if __name__ == '__main__':
    ThreadingHTTPServer(('127.0.0.1', int(sys.argv[1]) if len(sys.argv)>1 else 8765), Site).serve_forever()
