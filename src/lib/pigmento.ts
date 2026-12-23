/* El índigo acompaña a los proyectos; el del hospital (superficie clara) no
   lleva color: va sólo en tinta. */
export const pigmentoDe = (d: { superficie?: string }): string | false =>
  d.superficie === 'claro' ? false : 'con-indigo';
