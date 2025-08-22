<template>
    <el-dialog v-model="visible" title="修改密码" width="500" style="padding-bottom:20px ;">
        <el-form ref="formRef" :model="data" :rules="rules" label-width="95px" style="padding: 10px 45px 10px 0px;">
            <el-form-item label="原密码：" prop="old_pwd">
                <el-input v-model="data.old_pwd" type="password" show-password />
            </el-form-item>
            <el-form-item label="新密码：" prop="new_pwd">
                <el-input v-model="data.new_pwd" type="password" show-password />
            </el-form-item>
            <el-form-item label="确认密码：" prop="re_pwd">
                <el-input v-model="data.re_pwd" type="password" show-password />
            </el-form-item>
        </el-form>
        <template #footer>

            <el-button type="primary" @click="confirmUpdatePassword">确认修改</el-button>
            <el-button @click="visible = false">关闭</el-button>
        </template>


    </el-dialog>

</template>
<script setup>

import { ref, reactive } from 'vue';
import { ElMessage } from 'element-plus';
import req from '@/request'; // 引入异步访问服务端接口的封装对象
import {localTokenName} from '@/constants'; // 引入常量
import { useRouter } from 'vue-router';

const visible = ref(false); // 控制对话框的显示与隐藏
const open = () => {
    visible.value = true; // 打开对话框
};

const checkRePwd = (rule, value, callback) => {
    if (value !== data.new_pwd) {
        callback(new Error('两次输入的密码不一致'));
    } else {
        callback();
    }
};

const rules = {
    old_pwd: [
        { required: true, message: '请输入原密码', trigger: 'blur' }
    ],
    new_pwd: [
        { required: true, message: '请输入新密码', trigger: 'blur' },
        // { min: 6, max: 20, message: '密码长度在6-20个字符之间', trigger: 'blur' }
    ],
    re_pwd: [
        { required: true, message: '请确认新密码', trigger: 'blur' },
        { validator: checkRePwd, trigger: 'blur' }
    ]
};

const router = useRouter(); // 获得路由器
const formRef = ref(null); // 用于获取表单实例

const confirmUpdatePassword = () => {
    if (!formRef.value) return; // 确保formRef已定义
    formRef.value.validate(async (valid, fields) => {
        if (valid) {// 验证通过
            await req.put('/security/home/pwd', data);
            ElMessage.success('密码修改成功！请重新登录');
            localStorage.removeItem(localTokenName); // 清除token
            router.replace({ path: '/security/login' }); // 跳转到登录页面
        } else {// 验证不通过
            console.error('表单验证失败:', fields);
            ElMessage.warning('请检查输入的密码是否符合要求！');
        }
    });
}
defineExpose({ open }); // 暴露open方法给父组件调用
const data = reactive({
    old_pwd: '',
    new_pwd: '',
    re_pwd: ''
})

</script>
<style scoped></style>