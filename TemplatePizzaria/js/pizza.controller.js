angular.module("Pizzaria").controller("PizzariaController", function($scope){
    $scope.titulo = "Turma DTA 2025-2026 (Melhor DTA de Joinville)";

    $scope.pedidos = [
        {id: '123', mesa: 1, quantidade: 2, sabor: 'Calabresa'},
        {id: '456', mesa: 2, quantidade: 5, sabor: 'Peperoni'},
        {id: '789', mesa: 3, quantidade: 1, sabor: 'Portuguesa'},

    ];

    $scope.cadastrarPedido = function (){


        console.log($scope.novoPedido);

        let pedido = angular.copy($scope.novoPedido);

        pedido.id = Date.now();

        $scope.pedidos.push(pedido);

        $scope.novoPedido = {}



    }

    $scope.removerPedido = function (){
        alert(`excluindo o pedido com ID: ${id}`)

        angular.forEach($scope.pedidos, function (pedido, indice){

            if(pedido.id == id){
                $scope.pedidos.slice(indice, 1);
            }
        })
    }
 

})
