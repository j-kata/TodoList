function swapElements<T>(array: Array<T>, index1: number, index2: number) {
  const copyArray = [...array];
  [copyArray[index1], copyArray[index2]] = [
    copyArray[index2],
    copyArray[index1],
  ];
  return copyArray;
}

export { swapElements };
