let intereses = [0.05, 0.06, 0.07, 0.08, 0.09, 0.10];

for (let i = 0; i < intereses.length; i++) {
    tablaInteres(intereses[i]);
}

function tablaInteres(interes) {
    var monto; 
    var principal = 1000.00; 
    var tasa = interes;

    document.writeln("<table>");
    document.writeln("<caption>Cálculo de Interés Compuesto al " + interes + "</caption>");
    document.writeln("<thead><tr><th>Año</th><th>Monto en Depósito</th></tr></thead>");
    document.writeln("<tbody>");

    for (let año = 1; año <= 10; año++) {
        monto = principal * Math.pow(1 + tasa, año);

        if (año % 2 !== 0) {
            document.writeln(
                "<tr class='filaimpar'><td>" + año +
                "</td><td>" + monto.toFixed(2) + "</td></tr>"
            );
        } else {
            document.writeln(
                "<tr><td>" + año +
                "</td><td>" + monto.toFixed(2) + "</td></tr>"
            );
        }
    }

    document.writeln("</tbody></table><br></br>");
}