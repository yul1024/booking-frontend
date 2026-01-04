<script setup lang="ts">
import { RouterLink, RouterView } from 'vue-router'
import axios from 'axios'
import { ref, reactive } from 'vue';

// const deleteRow = (index: number) => {
//   admin_list.value.splice(index, 1)
// }

const dialogFormVisible = ref(false)
const now_index = ref(0)

// const onAddItem = () => {
//     dialogFormVisible.value = true
//     // admin_list.value.push(admin)
// }

const order_again = (index: number) => {
    dialogFormVisible.value = true
    now_index.value = index
}

const submit_order = () => {
  console.log(order)
//   order_list.value.push(order.value)
  dialogFormVisible.value = false
}


const order = ref(
    {
        "ostuid" :  "456456",
        "oseatid":  "123477",
        "oroomid": "321",
        "ostarttime":"2024-04-01 07:50:00",
        "oendtime": "2024-04-01 09:50:00",
    }
)


const order_list = ref(
    [
        {
            "oseatid": "1234",
            "ostuid": "456456",
            "ochecked": "null",
            "oroomid": "321",
            "oid": "1",
            "ostarttime": "Mon Apr 01 07:50:00 CST 2024",
            "oendtime": "Mon Apr 01 09:50:00 CST 2024",
            "ochecktime": "null",
        },
        {
            "oseatid": "1234",
            "ostuid": "456456",
            "ochecked": "null",
            "oroomid": "321",
            "oid": "2",
            "ostarttime": "Mon Apr 01 07:50:00 CST 2024",
            "oendtime": "Mon Apr 01 09:50:00 CST 2024",
            "ochecktime": "null",
        },
        {
            "oseatid": "1234",
            "ostuid": "456456",
            "ochecked": "Y",
            "oroomid": "321",
            "oid": "3",
            "ostarttime": "Mon Apr 01 07:50:00 CST 2024",
            "oendtime": "Mon Apr 01 09:50:00 CST 2024",
            "ochecktime": "Mon Apr 01 07:55:00 CST 2024"
        }
    ]
)
</script>

<template>
    <h3>历史订单</h3>
  <el-table :data="order_list" style="width: 100%">
    <el-table-column fixed prop="oid" label="oid" width="150" />
    <el-table-column prop="ostuid" label="ostuid" width="120" />
    <el-table-column prop="oroomid" label="oroomid" width="120" />
    <el-table-column prop="oseatid" label="oseatid" width="120" />
    <el-table-column prop="ostarttime" label="ostarttime" width="120" />
    <el-table-column prop="oendtime" label="oendtime" width="120" />
    <el-table-column prop="ochecktime" label="ochecktime" width="120" />
    <el-table-column prop="ochecked" label="ochecked" width="300" />
    <el-table-column fixed="right" label="操作" width="120">
      <template #default="scope">
        <el-button
          link
          type="primary"
          size="small"
          @click.prevent="order_again(scope.$index)"
        >
          再次预定
        </el-button>
        <el-button
          link
          type="primary"
          size="small"
          @click.prevent="order_again(scope.$index)"
        >
          签到
        </el-button>
      </template>
    </el-table-column>
  </el-table>
  <!-- <el-button class="mt-4" style="width: 100%" @click="onAddItem">
    添加管理员
  </el-button> -->

  <el-dialog v-model="dialogFormVisible" title="订单" width="500">
    <el-form :model="order">
      <el-form-item label="ostuid" label-width="140px">
        <el-input v-model="order.ostuid" autocomplete="off" />
      </el-form-item>
      <el-form-item label="oroomid" label-width="140px">
        <el-input v-model="order.oroomid" autocomplete="off" />
      </el-form-item>
      <el-form-item label="oseatid" label-width="140px">
        <el-input v-model="order.oseatid" autocomplete="off" />
      </el-form-item>
      <el-form-item label="ostarttime" label-width="140px">
        <el-input v-model="order.ostarttime" autocomplete="off" />
      </el-form-item>
      <el-form-item label="oendtime" label-width="140px">
        <el-input v-model="order.oendtime" autocomplete="off" />
      </el-form-item>
    </el-form>
    <template #footer>
      <div class="dialog-footer">
        <el-button @click="dialogFormVisible = false">取消</el-button>
        <el-button type="primary" @click="submit_order">
          提交
        </el-button>
      </div>
    </template>
  </el-dialog>
</template>

<style scoped>

</style>