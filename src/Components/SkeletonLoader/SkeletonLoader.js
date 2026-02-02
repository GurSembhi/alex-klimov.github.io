import React from 'react';
import styles from './SkeletonLoader.module.css';

const SkeletonLoader = ({ height = '200px', width = '100%' }) => {
  return (
    <div
      className={styles.skeleton}
      style={{ height, width, minHeight: height }}
      aria-label="Loading..."
    />
  );
};

export default SkeletonLoader;
