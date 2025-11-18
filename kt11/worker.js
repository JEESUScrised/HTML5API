self.onmessage = function(e) {
    const { type, data } = e.data;
    
    if (type === 'calculate') {
        const { number } = data;
        
        let result = 0;
        for (let i = 0; i < number; i++) {
            result += Math.sqrt(i) * Math.sin(i) * Math.cos(i);
        }
        
        self.postMessage({
            type: 'result',
            result: result,
            input: number
        });
    } else if (type === 'fibonacci') {
        const { n } = data;
        
        function fib(n) {
            if (n <= 1) return n;
            return fib(n - 1) + fib(n - 2);
        }
        
        const result = fib(n);
        
        self.postMessage({
            type: 'fibonacciResult',
            result: result,
            input: n
        });
    } else if (type === 'prime') {
        const { max } = data;
        const primes = [];
        
        for (let num = 2; num <= max; num++) {
            let isPrime = true;
            for (let i = 2; i <= Math.sqrt(num); i++) {
                if (num % i === 0) {
                    isPrime = false;
                    break;
                }
            }
            if (isPrime) {
                primes.push(num);
            }
        }
        
        self.postMessage({
            type: 'primeResult',
            result: primes,
            count: primes.length
        });
    }
};

