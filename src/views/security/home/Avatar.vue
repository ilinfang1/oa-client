<template>
    <el-dialog v-model="visible" width="500" title="修改头像">
        <div style="display: flex; flex-direction: column; align-items: center; ">
            <h3 style="color: #666; margin-bottom: 5px;">当前头像</h3>
            <el-avatar :src="avatarUrl" :size="190"></el-avatar>
        </div>

        <div style="display: flex; flex-direction: column; align-items: center; margin-top: 20px;">
            <h3 style="color: #666; margin-bottom: 5px;">新头像</h3>
            <el-upload :on-change="onChange" :show-file-list="false" :auto-upload="false" class="avatar-uploader">
                <el-image v-if="imageUrl" :src="imageUrl" fit="scale-down" class="avatar"></el-image>
                <el-icon v-else class="avatar-uploader-icon">
                    <Plus />
                </el-icon>
            </el-upload>
        </div>
        <template #footer>
            <div style="text-align: center ; margin: 20px 0 5px;">
                <el-button type="primary" @click ="uploadAvatar">上传</el-button>
                <el-button @click="visible=false">关闭</el-button>
            </div>
        </template>

    </el-dialog>
</template>
<script setup>
import { Plus } from '@element-plus/icons-vue';
import { ref } from 'vue'
import req from '@/request' // 引入异步访问服务端接口的封装对象
import { ElMessage      } from 'element-plus';

const emit =  defineEmits(['update-ok']); // 定义一个事件，当头像更新成功时触发 


const visible = ref(false); // 控制对话框的显示与隐藏
let currentUser;

const open = (user) => {
    currentUser = user; // 保存当前用户信息
    getAvatar(); // 获取当前用户的头像
    visible.value = true; // 打开对话框
}

const avatarUrl = ref(''); // 当前头像的URL
const imageUrl = ref(''); // 待上传的新选择的头像的URL

const getAvatar = async () => {
    try {
        const bold = await req.get('/user/avatars/' + currentUser.userId, {
            responseType: 'blob' // 设置响应类型为blob
        });
        avatarUrl.value = URL.createObjectURL(bold); // 将blob转换为URL
    }
    catch (error) {
        console.error('获取头像失败:', error);
        avatarUrl.value = '/avatar.jpeg'; // 如果获取失败，使用默认头像
    }
}

let rawFile;// 用于存储上传的原始文件
const onChange = selectedFile => {
    rawFile = selectedFile.raw; // 获取上传的原始文件
    imageUrl.value= URL.createObjectURL(rawFile); // 创建一个临时的URL
}
const uploadAvatar = async () => {
    if (!rawFile) {
        ElMessage.warning('请先选择一个头像文件！');
        return;
    }
    const formData = new FormData();
    formData.append('avatar', rawFile); // 将文件添加到FormData中
    await req.post('/security/home/avatar' ,formData);
    emit('update-ok'); // 触发事件，通知父组件头像已更新
    await getAvatar(); // 重新获取头像
    ElMessage.success('头像上传成功！');
    imageUrl.value = ''; // 清空临时URL
    rawFile = false; // 清空原始文件
    visible.value = false; // 关闭对话框
}

//对外开放访问接口
defineExpose({
    open// 打开对话框的函数open方法
});

</script>
<style scoped>
.avatar-uploader {
    --uploader-width: 178px;
    --uploader-height: 178px;
}

.avatar-uploader {
    width: var(--uploader-width);
    height: var(--uploader-height);
    border: 1px dashed #ddd;
    cursor: pointer;
    overflow: hidden;
    transition: var(--el-transition-duration-fast);

    .avatar {
        width: var(--uploader-width);
        height: var(--uploader-height);
        border-radius: 5px;
    }
}

.avatar-uploader:hover {
    border-color: #09e;
}

.avatar-uploader-icon {
    font-size: 28px;
    color: #8c939d;
    width: var(--uploader-width);
    height: var(--uploader-height);
    text-align: center;
}
</style>