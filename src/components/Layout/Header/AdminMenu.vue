<template>
    <el-menu
        :default-active="activeIndex"
        class="el-menu-demo"
        mode="horizontal"
        :ellipsis="false"
        @select="handleSelect"
        :router="true"
    >
        <el-menu-item index="/admin/home">
            <h1>自习室管理系统</h1>
        </el-menu-item>
        <div class="flex-grow" />
        <el-menu-item index="/admin/admin">管理员管理</el-menu-item>
        <el-menu-item index="/admin/student">学生管理</el-menu-item>
        <el-menu-item index="/admin/room">自习室管理</el-menu-item>
        <el-menu-item index="/admin/seat">座位管理</el-menu-item>
<!--         <el-menu-item index="/contactus">联系我们</el-menu-item>-->
    </el-menu>
</template>
  
<script lang="ts" setup>
import { ref } from 'vue'
import { RouterLink } from 'vue-router';

const activeIndex = ref('1')
const handleSelect = (key: string, keyPath: string[]) => {
// console.log(key, keyPath)
}
</script>
  
<style scoped>
.flex-grow {
flex-grow: 1;
}
</style>
  