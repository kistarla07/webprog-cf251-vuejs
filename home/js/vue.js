const app = Vue.createApp({
    data() {
        return {
            message: "CSS and JavaScript in their own folder/files.",
            manyFoods: [
                {name: 'Thinker', url: 'https://i.pinimg.com/1200x/28/34/c5/2834c52896d6855fa053277f89da0cb8.jpg'},
                {name: 'Salad', url: 'img_salad.svg'},
                {name: 'Cake', url: 'img_cake.svg'},
                {name: 'Soup', url: 'img_soup.svg'},
                {name: 'Fish', url: 'img_fish.svg'},
                {name: 'Pizza', url: 'img_pizza.svg'},
                {name: 'Rice', url: 'img_rice.svg'}
            ]
        }
    }
})

app.mount('#app')

