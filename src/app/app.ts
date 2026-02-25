import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-root',
  imports: [FormsModule],
  templateUrl: './app.html'
})
export class AppComponent {
  private http = inject(HttpClient);

  apiBase = 'http://localhost:8080/api/impugnaine-intra/v1';

  // Archivo individual
  archivoPath = '';

  // ZIP
  archivosText = '';
  nombreZip = '';

  loading = signal(false);
  statusMsg = signal('');
  statusOk = signal(true);

  descargarArchivo() {
    this.loading.set(true);
    this.statusMsg.set('');

    const body = { archivo: this.archivoPath };

    this.http
      .post(`${this.apiBase}/dirAbogado/descarga-archivo`, body, {
        responseType: 'blob',
        observe: 'response'
      })
      .subscribe({
        next: res => {
          this.loading.set(false);
          const blob = res.body!;
          if (blob.type === 'application/json') {
            blob.text().then(t => {
              const err = JSON.parse(t);
              this.statusMsg.set(`Error ${err.codigo}: ${err.mensaje}`);
              this.statusOk.set(false);
            });
          } else {
            const filename = this.archivoPath.split('/').pop() ?? 'archivo';
            this.triggerDownload(blob, filename);
            this.statusMsg.set('✓ Archivo descargado correctamente');
            this.statusOk.set(true);
          }
        },
        error: e => {
          this.loading.set(false);
          this.statusMsg.set(`HTTP Error ${e.status}: ${e.statusText || e.message}`);
          this.statusOk.set(false);
        }
      });
  }

  descargarZip() {
    this.loading.set(true);
    this.statusMsg.set('');

    const archivos = this.archivosText
      .split('\n')
      .map(l => l.trim())
      .filter(Boolean);

    const body = { archivos, nombreZip: this.nombreZip };

    this.http
      .post(`${this.apiBase}/dirAbogado/descarga-archivosZip`, body, {
        responseType: 'blob',
        observe: 'response'
      })
      .subscribe({
        next: res => {
          this.loading.set(false);
          const blob = res.body!;
          if (blob.type === 'application/json') {
            blob.text().then(t => {
              const err = JSON.parse(t);
              this.statusMsg.set(`Error ${err.codigo}: ${err.mensaje}`);
              this.statusOk.set(false);
            });
          } else {
            this.triggerDownload(blob, this.nombreZip);
            this.statusMsg.set('✓ ZIP descargado correctamente');
            this.statusOk.set(true);
          }
        },
        error: e => {
          this.loading.set(false);
          this.statusMsg.set(`HTTP Error ${e.status}: ${e.statusText || e.message}`);
          this.statusOk.set(false);
        }
      });
  }

  private triggerDownload(blob: Blob, filename: string) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }
}
