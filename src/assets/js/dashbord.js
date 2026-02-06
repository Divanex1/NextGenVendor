$(document).ready(function() {
    $('.toggle').click(
        function() {
            $('body').toggleClass('resize-menu');
        });

});


// Assessments-chart-start
var ctx = document.getElementById('produc-selling').getContext("2d");

var gradientStroke = ctx.createLinearGradient(500, 0, 100, 0);
gradientStroke.addColorStop(0, '#FFC029');
gradientStroke.addColorStop(1, '#FFC029');

gradientStroke.addColorStop(1, '#FFC029');

var myChart = new Chart(ctx, {
    type: 'bar',
    data: {
        labels: ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG"],
        datasets: [{
            label: "Data",
            borderColor: gradientStroke,
            pointBorderColor: gradientStroke,
            pointBackgroundColor: gradientStroke,
            pointHoverBackgroundColor: gradientStroke,
            pointHoverBorderColor: gradientStroke,
            pointBorderWidth: 6,
            pointHoverRadius: 10,
            pointHoverBorderWidth: 1,
            pointRadius: 3,
            fill: true,
            borderWidth: 4,
            data: [200, 400, 600, 800, 1000, 500, 300, 600]
        }]
    },
    options: {
        legend: {
            position: "bottom"
        },
        scales: {
            yAxes: [{
                ticks: {
                    fontColor: "#949596",
                    fontStyle: "bold",
                    beginAtZero: true,
                    maxTicksLimit: 5,
                    padding: 5
                },
                gridLines: {
                    drawTicks: false,
                    display: false
                }

            }],

            xAxes: [{
                gridLines: {
                    zeroLineColor: "transparent"
                },
                ticks: {
                    padding: 2,
                    fontColor: "rgba(0,0,0,0.5)",
                    fontStyle: "bold"
                }
            }]
        }
    }
});
// Assessments-chart-end



// Candidates-chart-start
var ctx = document.getElementById('candidates-chart').getContext('2d');
var myChart = new Chart(ctx, {
    type: 'doughnut',
    data: {
        labels: ['Total Sale', 'Out Off stock Product', 'In Stok products'],
        datasets: [{
            label: '# of Votes',
            data: [20, 30, 50],
            backgroundColor: [
                '#2F80ED',
                '#FF392B',
                '#FF8901'
            ],
            borderColor: [
                '#2F80ED',
                '#FF392B',
                '#FF8901'
            ],
            borderWidth: 1
        }]
    },
    options: {
        cutoutPercentage: 50
    }
});
// Candidates-chart-end



// Data-tables-start
$(document).ready(function() {
    $('#assessments-table').DataTable();

});



// Data-tables-end






    window.onload = function () {

var options = {
   animationEnabled: true,  
   title:{
      text: ""
   },
   axisY: {
      title: "",
      valueFormatString: "#0,,.",
      suffix: "",
      prefix: ""
   },
   data: [{
      type: "area",
      markerSize: 10,
      xValueFormatString: "YYYY",
      yValueFormatString: "$#,##0.##",
      dataPoints: [
         { x: new Date(2000, 0), y: 2289000 },
         { x: new Date(2001, 0), y: 2830000 },
         { x: new Date(2002, 0), y: 1009000 },
         { x: new Date(2003, 0), y: 1840000 },
         { x: new Date(2004, 0), y: 1396000 },
         { x: new Date(2005, 0), y: 2613000 },
         { x: new Date(2006, 0), y: 1821000 },
         { x: new Date(2007, 0), y: 1000000 },
         { x: new Date(2008, 0), y: 1397000 },
         { x: new Date(2009, 0), y: 1506000 },
         { x: new Date(2010, 0), y: 1798000 },
         { x: new Date(2011, 0), y: 2386000 },
         { x: new Date(2012, 0), y: 4704000},
         { x: new Date(2013, 0), y: 4926000 },
         { x: new Date(2014, 0), y: 1394000 },
         { x: new Date(2015, 0), y: 972000 },
         { x: new Date(2016, 0), y: 1140000 }
      ]
   }]
};
$("#sales-overview").CanvasJSChart(options);

}


