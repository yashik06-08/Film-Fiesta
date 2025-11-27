import React from 'react'
import { Skeleton } from '../components';

function createSkeletons(nums=3) {
  const skeletons = [];

  for(let i=0; i<nums; i++) {
    skeletons.push(<Skeleton key={i} />);
  }

  return skeletons;
}


export default createSkeletons