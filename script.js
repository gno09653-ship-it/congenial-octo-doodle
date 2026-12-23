// Interactive Calculator & Affiliate Estimator Logic

document.addEventListener('DOMContentLoaded', () => {
    // Calculator elements
    const calcCoin = document.getElementById('calc-coin');
    const calcSlider = document.getElementById('calc-slider');
    const hashrateVal = document.getElementById('hashrate-val');
    const estDaily = document.getElementById('est-daily');
    const estMonthly = document.getElementById('est-monthly');
    const estYearly = document.getElementById('est-yearly');

    // Multipliers based on coin
    const coinMultipliers = {
        btc: { rate: 0.485, unit: 'TH/s' },
        kas: { rate: 0.620, unit: 'GH/s' },
        ltc: { rate: 0.510, unit: 'MH/s' }
    };

    function updateCalculator() {
        const coin = calcCoin.value;
        const power = parseFloat(calcSlider.value);
        const config = coinMultipliers[coin] || coinMultipliers.btc;

        hashrateVal.textContent = `${power} ${config.unit}`;

        const daily = power * config.rate;
        const monthly = daily * 30;
        const yearly = daily * 365;

        estDaily.innerHTML = `$${daily.toFixed(2)} <span class="text-sm text-emerald-400 font-normal">/ day</span>`;
        estMonthly.innerHTML = `$${monthly.toFixed(2)} <span class="text-sm text-gray-400 font-normal">/ mo</span>`;
        estYearly.innerHTML = `$${yearly.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} <span class="text-sm text-gray-400 font-normal">/ yr</span>`;
    }

    if (calcCoin && calcSlider) {
        calcCoin.addEventListener('change', updateCalculator);
        calcSlider.addEventListener('input', updateCalculator);
        updateCalculator();
    }

    // Affiliate Simulation elements
    const refUsers = document.getElementById('ref-users');
    const refAvg = document.getElementById('ref-avg');
    const refEarnings = document.getElementById('ref-earnings');

    function updateAffiliate() {
        const users = parseFloat(refUsers.value) || 0;
        const avgPurchase = parseFloat(refAvg.value) || 0;
        
        // 15% commission rate
        const totalSales = users * avgPurchase;
        const commission = totalSales * 0.15;

        if (refEarnings) {
            refEarnings.textContent = `$${commission.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} / mo`;
        }
    }

    if (refUsers && refAvg) {
        refUsers.addEventListener('input', updateAffiliate);
        refAvg.addEventListener('input', updateAffiliate);
        updateAffiliate();
    }
});
