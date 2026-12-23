import { crearPetalos, type Orden } from './petalos';

let mandar: ((o: Orden) => void) | undefined;
self.onmessage = (e: MessageEvent<Orden | { tipo: 'lienzo'; lienzo: OffscreenCanvas }>) => {
  if (e.data.tipo === 'lienzo') mandar = crearPetalos(e.data.lienzo);
  else mandar?.(e.data);
};
