<template>
    <!-- 最外层容器 -->
    <el-container style="position: fixed;left: 0;right: 0;top: 0;bottom: 0;">
        <!-- 侧边栏 -->
        <el-aside width="200px" style="background-color: #337ecc; padding: 0 5px 0 3px;">
            <!-- 头像 -->
            <div style="display:flex;justify-content: center; margin-top: 20px;">
                <el-avatar :src="avatarUrl" :size="150"></el-avatar>
            </div>
            <!-- 菜单 -->
            <el-menu active-text-color="pink" text-color="white" background-color="#226dbb"
                style="height: 100%; border-right: none;margin-top:30px ;border: none;" @select="goUrl">
                <el-sub-menu v-for="main in mainMenuList" :key="main.menuId" :index="main.menuId+''">
                    <template #title>
                        <span>{{main.menuName}}</span>
                    </template>
                    <el-menu-item v-for="sub in main.children" :key="sub.menuId" :index="sub.menuUrl">{{sub.menuName}}</el-menu-item>
                    
                </el-sub-menu>
            </el-menu>
        </el-aside>
        <!-- 右侧容器 -->
        <el-container style="position: absolute; left: 200px;right: 0;top: 0;bottom: 0;">
            <!-- 头部-->
            <el-header height="50px" style="padding: 0 5px; background-color: #79bbff;position: relative;">
                <div style="font-size: 24px;font-weight: bold;color: white;line-height: 50px;">学习OA云协同信息系统</div>
                <div style="position: absolute;right: 50px;bottom: 5px;">
                    <!-- 下拉菜单 -->
                    <el-dropdown  @command="handleCommand">
                        <span class="currentuser">
                            当前用户：[{{ currentUser.userId }}]{{ currentUser.userName }}
                            <el-icon class="el-icon--right" style="margin-left: 5px;">
                                <ArrowDown />
                            </el-icon>
                        </span>
                        <template #dropdown>
                            <el-dropdown-menu>
                                <el-dropdown-item command="avatar">修改头像</el-dropdown-item>
                                <el-dropdown-item command="pwd">修改密码</el-dropdown-item>
                                <el-dropdown-item command="exit">退出登录</el-dropdown-item>
                            </el-dropdown-menu>
                        </template>
                    </el-dropdown>
                </div>

            </el-header>
            <!-- 主体 -->
            <el-main style="padding: 0 3px; position: relative;">

                <el-breadcrumb :separator-icon="ArrowRight" style="height: 26px;line-height: 26px;">
                    <el-breadcrumb-item to="/welcome" >首页</el-breadcrumb-item>
                    <el-breadcrumb-item v-for="item in route.meta.position" :key="item">{{item}}</el-breadcrumb-item>
                    
                </el-breadcrumb>

                <div style="position: absolute;left: 3px;right: 3px;top: 26px;bottom: 0; padding-top: 10px;box-sizing: border-box;">
                    <router-view></router-view>
                </div>
                
            </el-main>
            <!-- 底部 -->
            <el-footer height="30px"
                style="padding: 0 5px; background-color: #79bbff ;color: white;font-size: 13px; line-height: 30px; text-align: center;">
                技术支持：&copy;2023-2024 学习OA云协同信息系统
            </el-footer>
        </el-container>
    </el-container>
    <Avatar ref="avatarRef" @update-ok="getAvatar"></Avatar>
    <pwd ref="pwdRef"></pwd> 
</template>

<script setup>
import { ArrowDown,ArrowRight } from "@element-plus/icons-vue"
import { ref } from 'vue'
import req from '@/request' //引入异步访问服务端接口的封装对象
import { useRouter, useRoute } from "vue-router";
import { apiBaseUrl ,localTokenName} from '@/constants'
import {ElMessage} from 'element-plus'
import Avatar from "./Avatar.vue/"// 引入自定义组件
import pwd from "./pwd.vue";

const pwdRef = ref(null); // pwdRef这个变量用来表示页面上以标签形式引入的pwd组件对象

const avatarRef = ref(null); // avatarRef这个变量用来表示页面上以标签形式引入的Avatar组件对象

const router = useRouter(); //获得路由器
const route = useRoute(); //获得路由对象

const mainMenuList = ref([]);
const getMainMenuList = async ()=>{
    const res = await req.get('/security/home/menus');
    mainMenuList.value = res.data;
}

getMainMenuList(); // 获取主菜单列表
const goUrl = url =>{
    router.push({ path: url });
    // console.log('跳转到：' + url);
}

const currentUser = ref(''); // 当前用户
const getCurrentUser = async ()=>{
    const res = await req.get('/security/home/currentuser');
    currentUser.value = res.data;
    getAvatar(); // 获取当前用户的头像
}
getCurrentUser(); // 获取当前用户信息

const handleCommand = command=>{
    switch (command) {
        case 'avatar':
            console.log('修改头像');
            avatarRef.value.open(currentUser.value); // 调用组件对象的open方法打开对话框
            break;
    case 'pwd':
            console.log('修改密码');
            pwdRef.value.open(); // 调用组件对象的open方法打开对话框
            break;
        case 'exit':
            console.log('退出登录');
            localStorage.removeItem(localTokenName); // 清除token
            ElMessage.success('退出登录系统成功！');
            router.replace({ path: '/security/login' }); // 跳转到登录页面
            break;
    }
}
const avatarUrl = ref(''); // 当前头像的URL
const getAvatar = async () => {
    try {
        const bold = await req.get('/user/avatars/' + currentUser.value.userId, {
            responseType: 'blob' // 设置响应类型为blob
        });
        avatarUrl.value = URL.createObjectURL(bold); // 将blob转换为URL
    }
    catch (error) {
        console.error('获取头像失败:', error);
        avatarUrl.value = '/avatar.jpeg'; // 如果获取失败，使用默认头像
    }
}

</script>
<style scoped>
.currentuser {
    color: white;
    border: none;
    outline: none;
    cursor: pointer;
}
</style>