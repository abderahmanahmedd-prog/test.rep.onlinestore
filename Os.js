function processOrders(orders) {
  let totalRevenue = 0;
  let successfulOrders = 0;
  let processedCount = 0;
  let consecutiveSkips = 0;
  let stockFailures = 0;
  let stopMessage = null;

  for (let i = 0; i < orders.length; i++) {
    const order = orders[i];
    const isSkipped = order.status === 'cancelled' || order.status === 'invalid' || !order.stockAvailable;

    if (isSkipped) {
      processedCount++;
      consecutiveSkips++;

      if (!order.stockAvailable) {
        stockFailures++;
      }

      if (consecutiveSkips >= 3 || stockFailures >= 3) {
        stopMessage = 'System stopped due to critical failure';
        break;
      }

      continue;
    }

    processedCount++;
    consecutiveSkips = 0;
    totalRevenue += order.amount;
    successfulOrders++;
  }

  return {
    totalRevenue,
    successfulOrders,
    processedCount,
    stopMessage
  };
}

function isSortedAscending(arr) {
  for (let i = 0; i < arr.length - 1; i++) {
    if (arr[i] > arr[i + 1]) {
      return false;
    }
  }
  return true;
}

function getNumbersGreaterThan(arr, value) {
  const result = [];
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] > value) {
      result.push(arr[i]);
    }
  }
  return result;
}

const sampleOrders = [
  { id: 1, status: 'valid', stockAvailable: true, amount: 100 },
  { id: 2, status: 'cancelled', stockAvailable: true, amount: 50 },
  { id: 3, status: 'valid', stockAvailable: false, amount: 200 },
  { id: 4, status: 'valid', stockAvailable: true, amount: 150 },
  { id: 5, status: 'invalid', stockAvailable: true, amount: 80 },
  { id: 6, status: 'invalid', stockAvailable: true, amount: 90 },
  { id: 7, status: 'invalid', stockAvailable: true, amount: 70 },
  { id: 8, status: 'valid', stockAvailable: true, amount: 300 }
];

console.log(processOrders(sampleOrders));

console.log(isSortedAscending([1, 2, 3, 4]));
console.log(isSortedAscending([5, 3, 8]));

console.log(getNumbersGreaterThan([2, 8, 5, 10, 1], 4));