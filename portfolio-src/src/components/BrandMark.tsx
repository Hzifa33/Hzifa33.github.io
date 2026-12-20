import React, { useId } from 'react';
import { motion } from 'framer-motion';

interface BrandMarkProps {
  dark?: boolean;
  inverse?: boolean;
  label: string;
}

const H_PATH =
  'M406 0L361 14L66 167L29 200L3 249L0 1273L21 1327L66 1369L369 1527L446 1536L507 1506L533 1457L533 1025L544 997L573 969L1130 672L1154 627L1157 267L1178 249L1199 249L1271 286L1311 342L1311 1194L1295 1229L1257 1259L1194 1290L1162 1278L1154 1257L1154 874L1122 862L1008 920L1003 1462L1024 1501L1058 1527L1146 1534L1486 1357L1523 1311L1536 1262L1533 253L1512 207L1470 167L1175 14L1130 0L1096 0L1045 19L1016 46L1003 77L1003 483L995 509L955 546L411 841L379 904L379 1271L342 1290L244 1234L223 1190L223 349L260 288L337 249L358 249L379 267L385 681L414 686L533 620L531 67L483 14Z';

/**
 * Inline simplified geometric H monogram (0 extra HTTP requests, instant theme switch).
 */
export const BrandMark: React.FC<BrandMarkProps> = ({ dark = false, inverse = false, label }) => {
  const uid = useId().replace(/:/g, '');
  const fg = inverse ? '#FAF4E6' : dark ? '#FAF4E6' : 'currentColor';
  return (
    <motion.span
      className={`nb-mark ${inverse ? 'nb-mark--inverse' : ''}`}
      whileHover={{ y: -1 }}
      transition={{ duration: 0.14 }}
    >
      <svg
        viewBox="-20 -20 1650 1640"
        width={38}
        height={38}
        className="nb-mark__img"
        role="img"
        aria-label="Hozaifa Abozaid"
      >
        <defs>
          <path id={`hm-${uid}`} d={H_PATH} />
        </defs>
        <use href={`#hm-${uid}`} transform="translate(86 68)" fill="#FACC15" />
        <use href={`#hm-${uid}`} fill={fg} />
      </svg>
      <span className="nb-mark__word">{label}</span>
    </motion.span>
  );
};
