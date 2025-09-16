// // const userName = document.querySelector('#userName')

// // // Сохранение данных
// // localStorage.setItem('user', 'Ayana')

// // // Получение данных
// // let user = localStorage.getItem('user')
// // console.log(user)

// // // userName.textContent = user
// // userName.innerHTML = `<h1>Привет, ${user}</h1>`

// // localStorage.removeItem('user')
// // localStorage.clear()

// let user = {
//   name: 'Seyil',
//   age: 25,
//   rele: 'Frontend Developer',
// }

// localStorage.setItem('user', JSON.stringify(user))

// let saveUser = JSON.parse(localStorage.getItem('user'))

// console.log(saveUser.name)

const users = [
  {
    id: 1,
    name: 'Avtandil',
    img: './img/moonling.jpg',
  },
  {
    id: 2,
    name: 'Adilet',
    img: './img/moonling.jpg',
  },
  {
    id: 3,
    name: 'Akylai',
    img: './img/moonling.jpg',
  },
  {
    id: 4,
    name: 'Aigerim',
    img: './img/moonling.jpg',
  },
]

let favorites = JSON.parse(localStorage.getItem('favorites')) || []

console.log(favorites.length)

const count = document.querySelector('#count')
count.innerHTML = `<p>${favorites.length}</p>`

function renderUsers() {
  const container = document.querySelector('#users')
  container.innerHTML = ''

  users.forEach(user => {
    const div = document.createElement('div')
    div.className = 'user'
    div.innerHTML = `
      <img src=${user.img}>
      <h2>${user.name}</h2>
      <button class='border bg-[green] w-full text-white hover:bg-black cursor-pointer' onclick="addToFavorites(${user.id})">В избранное</button>
    `
    container.appendChild(div)
  })
}

function renderFavorites() {
  const container = document.querySelector('#favorites')
  container.innerHTML = ''

  if (!favorites.length === 0) {
    container.innerHTML = `<h1>Нет избранных пользователей</h1>`
  }

  favorites.forEach(user => {
    const div = document.createElement('div')
    div.className = 'user favorite'
    div.innerHTML = `
      <img src=${user.img}>
      <p>${user.name}</p>
    `
    container.appendChild(div)
  })
}

function addToFavorites(id) {
  const user = users.find(u => u.id === id)

  if (!favorites.some(f => f.id === id)) {
    favorites.push(user)
    localStorage.setItem('favorites', JSON.stringify(favorites))
    alert('Пользователь в избранных')
    renderFavorites()
  } else {
    alert(user.name + 'Уже в избранных')
  }
}

renderUsers()
renderFavorites()
















