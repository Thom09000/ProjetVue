import { createRouter, createWebHistory } from "vue-router";

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: "/home",
      name: "home",
    },
    {
      path: "/about",
      name: "about",
      component: () => import("../views/About.vue")
    },
    {
      path: "/contact",
      name: "contact",
      component: () => import("../views/Contact.vue")
    },
    {
      path: "/user",
      name: "user",
      component: () => import("../views/User.vue")
    },
    {  
    path: "/count",
      name: "count",
      component: () => import("../views/Count.vue")
    },
    {  
    path: "/event",
      name: "event",
      component: () => import("../views/Event.vue")
    },
        {  
    path: "/newCount",
      name: "newCount",
      component: () => import("../views/NewCount.vue")
    },
            {  
    path: "/cardix",
      name: "cardix",
      component: () => import("../views/Cardix.vue")
    },
                {  
    path: "/dynastyle",
      name: "dynastyle",
      component: () => import("../views/Dynastyle.vue")
    },
                    {  
    path: "/pokemon",
      name: "pokemon",
      component: () => import("../views/Pokemon.vue")
    },
                        {  
    path: "/props",
      name: "props",
      component: () => import("../components/Props.vue")
    },
  ]
});

export default router;
