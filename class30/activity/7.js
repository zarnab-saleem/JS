let mybtn = document.getElementById('mybtn');
mybtn.onclick = function removeitem()
{
         let table = document.getElementById('table');
         let row = document.createElement('tr');
         table.append(row);
          let col = document.createElement('td');
         table.append(col);
          let col2 = document.createElement('td');
         table.append(col2);
} 