import React from 'react';
import { splitEmphasis } from '../../i18n';

interface EmphasisProps {
  /** Texto con la parte destacada entre asteriscos: 'Trabajo *seleccionado*'. */
  text: string;
  /** Clase para el <em> (p. ej. 'serif' fuera de los headings). */
  emClassName?: string;
}

/**
 * Pinta un texto traducido con su parte en cursiva serif (<em>), esté donde
 * esté en la frase (en inglés el orden cambia: '*Full-stack* developer').
 * Sin HTML en los diccionarios ni `set:html`. Se renderiza en build.
 */
const Emphasis: React.FC<EmphasisProps> = ({ text, emClassName }) => (
  <>
    {splitEmphasis(text).map((part, index) =>
      part.em ? (
        <em key={index} className={emClassName}>
          {part.text}
        </em>
      ) : (
        <React.Fragment key={index}>{part.text}</React.Fragment>
      ),
    )}
  </>
);

export default Emphasis;
