export function readImageAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("No se pudo leer el archivo."));
    reader.onload = () => {
      if (typeof reader.result !== "string") {
        reject(new Error("El archivo no contiene una imagen válida."));
        return;
      }
      resolve(reader.result);
    };
    reader.readAsDataURL(file);
  });
}
