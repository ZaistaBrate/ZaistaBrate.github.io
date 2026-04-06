function loadMovies(search = '') {
    fetch(`https://movie.pequla.com/api/movie?search=${search}`)
        .then(rsp => rsp.json())
        .then(data => {
            const template = document.getElementById('movie-template')
            const list = document.getElementById('movies')
        
            list.innerHTML = ''

        for (let movie of data) {
            const copy = template.content.cloneNode(true)

            const img = copy.querySelector('.card-img-top')
            img.src = movie.poster
            img.alt = movie.title

            copy.querySelector('.card-title').innerText = movie.title
            copy.querySelector('.card-subtitle').innerText = movie.director.name
            copy.querySelector('.card-text').innerText = movie.shortDescription

            copy.querySelector('.card').addEventListener('click', (event) => {
                window.location.href = `./details.html?p=${movie.shortUrl}`
            })

            list.appendChild(copy)
        }
    })
}

    const input = document.getElementById('searchInput')
    const btn = document.getElementById('searchBtn')

    btn.addEventListener('click', () => {
        loadMovies(input.value)
    })

    let timeout
    input.addEventListener('keyup', (event) => {
        if(input.value.length != ''){
            clearTimeout(timeout)
                timeout = setTimeout(() => {
            loadMovies(input.value)
         }, 1000)
        }
    })


document.addEventListener('DOMContentLoaded', () => {
    loadMovies()
})