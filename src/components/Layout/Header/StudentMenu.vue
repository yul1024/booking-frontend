<template>
    <el-menu
        :default-active="activeIndex"
        class="el-menu-demo"
        mode="horizontal"
        :ellipsis="false"
        @select="handleSelect"
        :router="true"
    >
        <el-menu-item index="/student/home">
            <h1>自习室服务系统</h1>
        </el-menu-item>
        <div class="flex-grow" />
        <!-- <el-menu-item index="/student/">管理员管理</el-menu-item> -->
        <el-menu-item index="/student/ordersearch">搜索座位</el-menu-item>
        <el-menu-item index="/student/ordernear">附件座位</el-menu-item>
        <el-menu-item index="/student/ordergood">推荐座位</el-menu-item>
<!--         <el-menu-item index="/student/order">座位管理</el-menu-item>-->
        <el-menu-item index="/student/space">个人中心</el-menu-item>
<!--         <el-menu-item index="/student/">联系我们</el-menu-item>-->
    </el-menu>
</template>
  
<script lang="ts" setup>
import { ref } from 'vue'
import { RouterLink } from 'vue-router';

const activeIndex = ref('1')
const handleSelect = (key: string, keyPath: string[]) => {
console.log(key, keyPath)
}
</script>
  
<style scoped>
.flex-grow {
flex-grow: 1;
}
</style>
  