function a() {
    let f = [0,1,0,1,0,1,0,1,0,1];
    console.log(f[6]);
}

function b() {
    let g = new Array(5);
    for (let i = 0; i < g.length; i++) {
        g[i] = 8;
    }
}

function c() {
    let total = 0
    let c = new Array(100);
    for (let i = 0; i < c.length; i++) {
        total += c[i];
    }
    console.log(total);
}

function d() {
    let a = new Array(11);
    let b = new Array(34);
    for (let i = 0; i < a.length; i++) {
        b[i] = a[i];
    }
}

function e(){
    let w = new Array(99);
    let min = 0;
    let max = 0;
    for (element in w) {
        w[element] = Math.random() * 100
    }
    for (let i = 0; i < w.length; i++) {
        if (w[i] < min) {
            min = w[i];
        }
        if (w[i] > max) {
            max = w[i];
        }
    }
    console.log(min, max);
}





