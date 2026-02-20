export default defineNuxtRouteMiddleware((to, from) => {

            useRouter().afterEach(() => {
        console.log('hi')
    })

})