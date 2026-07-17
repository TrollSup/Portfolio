let chart = null;

document.addEventListener('DOMContentLoaded', function() {
   const buildBtn = document.getElementById('buildBtn');
   buildBtn.addEventListener('click', buildChart);
});

function buildChart() {
   const dataInput = document.getElementById('dataInput').value;
   if (!dataInput.trim()) {
       alert('Введите данные для построения графика');
       return;
   }
   const chartType = document.getElementById('chartType').value;
   const numbers = dataInput.split(',').map(num => parseFloat(num.trim())).filter(num => !isNaN(num));
   if (numbers.length % 2 !== 0) {
       alert('Введите четное количество чисел для построения графика');
       return;
   }
   const labels = [];
   const data = [];
   for (let i = 0; i < numbers.length; i += 2) {
       labels.push(numbers[i]);
       data.push(numbers[i + 1]);
   }
   const ctx = document.getElementById('myChart').getContext('2d');
   if (chart) {
       chart.destroy();
   }
    
   const chartColor = chartType === 'line' ? 'rgba(75, 192, 192, 1)' : 'rgba(255, 99, 132, 1)';
    
   chart = new Chart(ctx, {
       type: chartType,
       data: {
           labels: labels,
           datasets: [{
               label: 'Данные',
               data: data,
               backgroundColor: chartColor,
               borderColor: chartColor,
               borderWidth: 1
           }]
       },
       options: {
           responsive: true,
           maintainAspectRatio: true,
           plugins: {
               legend: {
                   display: true,
                   position: 'top',
               },
           }
       }
   });
}
