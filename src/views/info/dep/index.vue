<template>

    <el-form :inline="true"  :model="query"  >
        <el-form-item label="部门编号">
            <el-input v-model="query.d_id" placeholder="请输入部门编号" clearable></el-input>
        </el-form-item>
        <el-form-item label="部门名称">
            <el-input v-model="query.d_name" placeholder="请输入部门名称" clearable></el-input>
        </el-form-item>
        <el-form-item label="部门备注">
            <el-input v-model="query.d_remark" placeholder="请输入部门备注" clearable></el-input>
        </el-form-item>
        <el-form-item label="部门状态">
            <el-select v-model="query.d_status" placeholder="请选择部门状态" style="width: 90px;" clearable @change="getPage(1)">
                <el-option label="全部" value=""></el-option>
                <el-option v-for="(item, status) in statusMap" :key="status" :label="item.text" :value="status"></el-option>
            </el-select>
        </el-form-item>
        <el-form-item>
            <el-button :icon="Search" type="primary" @click="getPage(1)">查询</el-button>
            <el-button :icon="Plus" type="primary" @click="depAddRef.open()">新增</el-button>
            <el-button :icon="Delete" type="danger"@click="execMultDel" >删除</el-button>
            <el-button @click="getPage(1)">重置</el-button>
        </el-form-item>

    </el-form>

    <el-table :data="page.list" @selection-change="onSelectionChange" style="width: 100%; margin-top: 20px;">
        <el-table-column type="selection" width="55"></el-table-column>
        <el-table-column prop="d_id" label="部门编号"></el-table-column>
        <el-table-column prop="d_name" label="部门名称"></el-table-column>
        <el-table-column label="部门备注">
            <template #default="{ row }">
                <span v-if="row.d_remark?.length <= 20">{{ row.d_remark }}</span>
                <span v-else-if="!row.d_remark?.length">无备注</span>
                <span v-else>
                    <el-popover effect="dark" placement="top-start" width="200" :width="400" :content="row.d_remark"
                        trigger="hover">

                        <template #reference>
                            {{ row.d_remark?.slice(0, 20) }}...
                        </template>

                    </el-popover>
                </span>
            </template>
        </el-table-column>
        <el-table-column label="部门状态">
            <template #default="{ row }">
                <el-tag :type="statusMap[row.d_status].type">{{ statusMap[row.d_status].text }}</el-tag>

            </template>
        </el-table-column>
        <el-table-column label="操作">
            <template #default="{ row }">
                <el-button v-if="row.d_status === 0" size="small" @click="depUpdRef.open(row)">修改</el-button>
                <el-button v-if="row.d_status === 0" type="danger" size="small" @click="execDel(row.d_id)">删除</el-button>
                <el-button v-if="row.d_status === 0" type="primary" size="small" @click="changeStatus(row.d_id,1)">确定</el-button>
                <el-button v-if="row.d_status === 1 || row.d_status === 3" type="success" size="small" @click="changeStatus(row.d_id,2)">启用</el-button>
                <el-button v-if="row.d_status === 2" type="danger" size="small"@click="changeStatus(row.d_id,3)">禁用</el-button>
            </template>
        </el-table-column>


    </el-table>
    <!-- 分页组件 -->
    <el-pagination :total="page.total" v-model:page-size="query.pageSize"v-model:current-page="query.pageNum" @current-change="getPage"@size-change="getPage(1)"
        layout="sizes, prev, pager, next, jumper,->,total" :page-sizes="[2,3,5, 10, 15, 20]" style="margin-top: 20px;">
        
    </el-pagination>
    <!-- 部门新增 -->
     <dep-add ref="depAddRef" @add-ok="getPage(page.last+1)"></dep-add>

    <!-- 部门修改 -->
    <dep-upd ref="depUpdRef" @upd-ok="getPage(page.current)"></dep-upd>
        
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

}; // 部门状态映射

const query = reactive({
    pageNum: 1, // 当前页码
    pageSize: 5, // 每页条数
    d_id: '', // 部门ID
    d_name: '', // 部门名称
    d_remark: '', // 部门备注
    d_status: '', // 部门状态
}); // 查询条件

//查询结果
const page = ref({
    total: 0, // 总条数
    list: [], // 数据列表
}); // 当前页码

const getPage = async (pageNum = 1) => {
    query.pageNum = pageNum; // 更新当前页码
    const res = await req.get('/info/dep', { params: query }); // 调用服务端接口获取数据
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
    ids.value = selections.map(item =>item.d_id     );// 将选中行的ID存储到ids数组中

};

// 引入新增部门组件
import DepAdd from './DepAdd.vue';// 引入新增部门组件

const depAddRef = ref(null); // 用于获取新增部门组件实例

// 引入修改部门组件
import DepUpd from './DepUpd.vue';

const depUpdRef = ref(null); // 用于获取修改部门组件实例

// 执行单删除操作
const execDel = async (d_id) => {
    await ElMessageBox.confirm('是否确认删除该部门?', '警告', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
    }); 
    await req.delete('/info/dep/'+d_id); // 调用服务端接口删除部门
    getPage(page.value.current); // 刷新当前页数据
    ElMessage.success('删除部门成功'); // 显示成功消息
}
// 执行批量删除操作
const execMultDel = async () => {
    if (!ids.value || !ids.value.length) { // 检查是否有选中行
        ElMessage.error('请至少选择一条数据'); // 提示用户至少选择一条数据
        return;
    }
    await ElMessageBox.confirm('是否确认删除选中的部门?', '警告', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
    });
    await req.delete('/info/dep', { data: ids.value }); // 调用服务端接口批量删除部门
    getPage(page.value.current); // 刷新当前页数据
    ElMessage.success('批量删除部门成功'); // 显示成功消息

}
//修改部门状态
const changeStatus = async (d_id, status) => {
    await ElMessageBox.confirm("你确认要"+statusMap[status].statusOpr+"选中的部门的状态吗?", "警告", {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
    });
    await req.put('/info/dep/'+d_id+'/'+status); // 调用服务端接口修改部门状态
    getPage(page.value.current); // 刷新当前页数据
    ElMessage.success(statusMap[status].statusOpr+"选中的部门的状态成功"); // 显示成功消息
};


</script>