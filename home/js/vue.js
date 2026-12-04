const app = Vue.createApp({
    data() {
        return {
            message: "CSS and JavaScript in their own folder/files.",
            manyFoods: [
                {name: 'Dawg', url: 'https://i.pinimg.com/736x/49/7a/55/497a553c9205d9aa4e2462d8f1ce8a2b.jpg'},
                {name: 'Pooh', url: 'https://i.pinimg.com/736x/42/67/06/4267060471674e9be61769a4c77c49bf.jpg'},
                {name: 'Lebron', url: 'https://i.pinimg.com/736x/33/af/a6/33afa6fc642f0209b760892ba9648ba7.jpg'},
                {name: 'Minion', url: 'https://i.pinimg.com/736x/ba/18/95/ba1895156cc7bba4708e617cda753f2d.jpg'},
                {name: 'Man', url: 'https://i.pinimg.com/736x/e8/be/57/e8be57a43a05d650a58b13354061966f.jpg'},
                {name: 'Jorker', url: 'https://i.pinimg.com/736x/42/6d/af/426dafcb6c4f686e85f7549d89fec1bf.jpg'},
                {name: 'Pinoy', url: 'https://i.pinimg.com/736x/a1/a2/c4/a1a2c480e02f2b3b66fe9d016e7f4e0d.jpg'}
            ]
        }
    }
})

app.mount('#app')

