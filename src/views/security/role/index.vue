<template>

    <el-form :inline="true"  :model="query"  >
        <el-form-item label="角色编号">
            <el-input v-model="query.ro_id" placeholder="请输入角色编号" clearable></el-input>
        </el-form-item>
        <el-form-item label="角色名称">
            <el-input v-model="query.ro_name" placeholder="请输入角色名称" clearable></el-input>
        </el-form-item>
        <el-form-item>
            <el-button :icon="Search" type="primary" @click="getPage(1)">查询</el-button>
            <el-button :icon="Plus" type="primary" @click="roleAddRef.open()">新增</el-button>
            <el-button :icon="Delete" type="danger"@click="execMultDel" >删除</el-button>
            <el-button @click="getPage(1)">重置</el-button>
        </el-form-item>

    </el-form>

    <el-table :data="page.list" @selection-change="onSelectionChange" style="width: 100%; margin-top: 20px;">
        <el-table-column type="selection" width="55"></el-table-column>
        <el-table-column prop="ro_id" label="编号"></el-table-column>
        <el-table-column prop="ro_name" label="名称"></el-table-column>
        <el-table-column  label="权限">
            <template #default="{ row }">
                <el-tag v-for="name in row.funNameList" :key="name" type="success" size="small" style="margin: 5px;" effect="dark">{{ name }}</el-tag>
            </template>
        </el-table-column>
       
        
        <el-table-column label="操作">
            <template #default="{ row }">
                <el-button  size="small" @click="roleUpdRef.open(row)">修改</el-button>
                <el-button  type="danger" size="small" @click="execDel(row.ro_id)">删除</el-button>
                <el-button  type="primary" size="small"@click="roleFunRef.open(row)" >权限</el-button>
            </template>
        </el-table-column>


    </el-table>
    <!-- 分页组件 -->
    <el-pagination :total="page.total" v-model:page-size="query.pageSize"v-model:current-page="query.pageNum" @current-change="getPage"@size-change="getPage(1)"
        layout="sizes, prev, pager, next, jumper,->,total" :page-sizes="[2,3,5, 10, 15, 20]" style="margin-top: 20px;">
        
    </el-pagination>
    <!-- 角色新增 -->
     <role-add ref="roleAddRef" @add-ok="getPage(page.last+1)"></role-add>

    <!-- 角色修改 -->
    <role-upd ref="roleUpdRef" @upd-ok="getPage(page.current)"></role-upd>

    <!-- 角色权限 -->
    <role-fun ref="roleFunRef" ></role-fun>
        
</template>
<script setup>


import { ref, reactive } from 'vue';
import req from '@/request'; // 引入异步访问服务端接口的封装对象
import { ElMessage } from 'element-plus'; // 引入Element Plus的消息提示组件
import { ElMessageBox } from 'element-plus';
import { Search, Plus, Delete } from '@element-plus/icons-vue';// 引入搜索图标



//定义状态映射
const statusMap = {
    0: { text: '未确定', type: 'info' },
    1: { text: '已确定', type: 'primary',statusOpr:'确定'},
    2: { text: '已启用', type: 'success' ,statusOpr:'启用'},
    3: { text: '已禁用', type: 'danger' ,statusOpr:'禁用'},

}; // 角色状态映射

const query = reactive({
    pageNum: 1, // 当前页码
    pageSize: 5, // 每页条数
    ro_id: '', // 角色ID
    ro_name: '', // 角色名称
    
}); // 查询条件

//查询结果
const page = ref({
    total: 0, // 总条数
    list: [], // 数据列表
}); // 当前页码

const getPage = async (pageNum = 1) => {
    query.pageNum = pageNum; // 更新当前页码
    const res = await req.get('/security/role', { params: query }); // 调用服务端接口获取数据
    page.value = res.data; // 更新查询结果
    //使用获取的分页数据相关值query.pageNum = res.data.pageNum; // 更新当前页码
    //query.pageSize = res.data.pageSize; // 更新每页条数
    //page.value.total = res.data.total; // 更新总条数
    //page.value.list = res.data.list; // 更新数据列表
    query.pageNum = page.value.current; // 更新当前页码
    query.pageSize = page.value.pageSize; // 更新每页条数


};
getPage(); // 初始加载数据

const ids = ref([]); // 用于存储选中行的ID

// 处理选中行数据的函数
const onSelectionChange =selections=>{
    console.log('选中的行数据:', selections); // 处理选中的行数据
    ids.value = selections.map(item =>item.ro_id     );// 将选中行的ID存储到ids数组中

};

// 引入新增角色组件
import RoleAdd from './RoleAdd.vue';// 引入新增角色组件

const roleAddRef = ref(null); // 用于获取新增角色组件实例

// 引入修改角色组件
import RoleUpd from './RoleUpd.vue';

const roleUpdRef = ref(null); // 用于获取修改角色组件实例

// 执行单删除操作
const execDel = async (ro_id) => {
    await ElMessageBox.confirm('是否确认删除该角色?', '警告', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
    }); 
    await req.delete('/security/role/'+ro_id); // 调用服务端接口删除角色
    getPage(page.value.current); // 刷新当前页数据
    ElMessage.success('删除角色成功'); // 显示成功消息
}
// 执行批量删除操作
const execMultDel = async () => {
    if (!ids.value || !ids.value.length) { // 检查是否有选中行
        ElMessage.error('请至少选择一条数据'); // 提示用户至少选择一条数据
        return;
    }
    await ElMessageBox.confirm('是否确认删除选中的角色?', '警告', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
    });
    await req.delete('/security/role', { data: ids.value }); // 调用服务端接口批量删除角色
    getPage(page.value.current); // 刷新当前页数据
    ElMessage.success('批量删除角色成功'); // 显示成功消息

}

//权限
import RoleFun from './RoleFun.vue'; // 引入角色权限组件
const roleFunRef = ref(null); // 用于获取角色权限组件实例



</script>