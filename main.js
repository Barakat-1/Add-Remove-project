var Container = [];
var proName = document.getElementById("proName");
var proCategory = document.getElementById("proCategory");
var proPrice = document.getElementById("proPrice");
var proDesc = document.getElementById("proDesc");
var proSearch = document.getElementById("proSearch");
var btn = document.getElementById("btn");

btn.onclick = function(e) {
    var pro = {
        name:proName.value,
        price:proPrice.value,
        category:proCategory.value,
        desc:proDesc.value,
    }
    Container.push(pro);
    e.preventDefault();
    disPro();
}

function disPro() {
    var allPro =``;
    for (let i = 0; i < Container.length; i++) {
        allPro +=`
          <tr>
                  <th scope="row">${ i + 1}</th>
                  <td>${Container[i].name}</td>
                  <td>${Container[i].category}</td>
                  <td>${Container[i].price}</td>
                  <td>${Container[i].desc}</td>
                  <td class="d-flex">
                    <div class="icon-con bg-success text-white p-1 me-2">
                      <i class="fa-regular fa-pen-to-square"></i>
                    </div>
                    <div class="icon-con bg-danger text-white p-1" onclick ="delPro(${i})" >
                      <i class="fa-regular fa-trash-can"></i>
                    </div>
                  </td>
                </tr>
        `
        
    }
 document.getElementById("tbody").innerHTML =allPro;   
}

function delPro(index) {
    Container.splice(index,1);
    disPro();
}