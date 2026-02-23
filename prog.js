let arr=[
    "i want to wake up at early morning @6 am",
    "i want to attend class @1.30 pm",
    "i want to complete my practice @6 pm"
]


function display(){
    let trs="";


    for(let ind in arr){
        trs+=`
            <tr>
                <td>${arr[ind]}</td>
                <td>
                    <button onclick="deleteTask(${ind});">Detele</button>
                </td>
                <td>
                    <button onclick="editTask(${ind});">Edit</button>
                </td>
            </tr>
        `
    }
    let table=`
        <table border="1px">
            ${trs}
        </table>
    `
    console.log(table);
    let refElem=document.getElementById("ref");
    refElem.innerHTML=table;
}


display();


function deleteTask(index){
    let res=confirm("want to delete task???");
    if(res==false){
        return;
    }


    arr.splice(index,1);//splice(ind,noofitems)
    display();
   
}
function editTask(index){
    let task=prompt("enter task");
    arr[index]=task;
    display();
}
function addTask(){
    let textBoxElem=document.getElementById("textBox");
    let task=textBoxElem.value;
    arr.push(task);
    display();
}
