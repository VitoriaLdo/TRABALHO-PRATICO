const categorias = {}
let estoque = 0
let indisponiveis = 0

data.produtos.forEach(livro => {

    if(categorias[livro.categoria]){
        categorias[livro.categoria]++
    } 
    else {
        categorias[livro.categoria] = 1
    }

    if(livro.emEstoque){
        estoque++   
    }
    else {
        indisponiveis++
    }
})

document.getElementById("totalLivros").textContent = data.produtos.length
document.getElementById("estoque").textContent = estoque
document.getElementById("indisponiveis").textContent = indisponiveis

new Chart(
    document.getElementById("graficoCategorias"), {
        type:"pie",
        data:{
            labels:Object.keys(categorias),
                datasets:[{
                data:Object.values(categorias),
                backgroundColor:[
                    "#234d20",
                    "#4f772d",
                    "#90a955",
                    "#c9df8a",
                    "#31572c"
]}]},

options:{
    responsive:true,
    plugins:{
        legend:{
            position:"bottom"
}}}})