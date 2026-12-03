// Konfigurasi project: ubah di sini jika sheet berganti.
window.CONFIG = {
  sheetId: "1L7C97VXRPYolFVZQIf2NqClF3TBmAsmySTkpS9vh7JM",
  gid: "",                      // kosong = tab pertama; isi angka gid jika tab lain
  snapshot: "data/lagu.csv",    // cadangan jika Google Sheet tidak bisa diakses
  liveUrl() {
    return `https://docs.google.com/spreadsheets/d/${this.sheetId}/gviz/tq?tqx=out:csv` + (this.gid ? `&gid=${this.gid}` : "");
  }
};
