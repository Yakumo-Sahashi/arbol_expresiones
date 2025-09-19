
$("#text").text("testing")

$(document).ready(() => {
    function extrer_datos(url){
        $.ajax({
            url:url,
            success:function(respuesta){
                console.log(respuesta)
            }
        });
    }
    function consulta_api() {
        $.ajax({
            url:"https://pokeapi.co/api/v2/pokemon",
            type:"GET",
            success:function(respuesta){
                let datos = respuesta;
                for(let i = 0; i < 10; i++){
                    console.log(datos['results'][i].name);
                    extrer_datos(datos['results'][i].url);
                }
            }
        });
    }
    consulta_api();
});
