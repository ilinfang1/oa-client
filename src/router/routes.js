


const homeChildRoutes = [// 子路由配置
    {
        path: '/info/dep',
        name: 'InfoDep',
        component: () => import('@/views/info/dep/index.vue'),
        meta: {
            position:["信息管理", "部门管理"],
        }
    },
    {
        path: '/welcome',
        name: 'Welcome',
        component: () => import('@/views/welcome.vue'),
        meta: {
            position:[],
        }
    },
    {
        path: '/info/emp',
        name: 'Infoemp',
        component: () => import('@/views/info/emp/index.vue'),
        meta: {
            position:["信息管理", "员工管理"],
        }
    },
    {
        path: '/security/role',
        name: 'SecurityRole',
        component: () => import('@/views/security/role/index.vue'),
        meta: {
            position:["安全管理", "角色管理"],
        }
    }
    

];

const routes = [
    {
        path: '/',
        redirect: '/security/home',
    },
    {
        path: '/test',
        name: 'Test',
        component: () => import('@/views/Test.vue'),
    },
    {
        path: '/security/login',
        name: 'SecurityLogin',
        component: () => import('@/views/security/login/index.vue'),
    },
    {
        path: '/security/home',
        name: 'SecuritHome',
        component: () => import('@/views/security/home/index.vue'),
        children: homeChildRoutes
    },
    

];
export default routes;