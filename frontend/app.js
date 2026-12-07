fetch('/api/items')
    .then(response => response.json())
    .then(data => {
        const list = document.getElementById('items-list');
        list.innerHTML = '';
        data.forEach(item => {
            const li = document.createElement('li');
            li.textContent = `ID: ${item.id} — ${item.name}`;
            list.appendChild(li);
        });
    })
    .catch(err => {
        document.getElementById('items-list').textContent = 'Ошибка загрузки данных API';
        console.error(err);
    });
