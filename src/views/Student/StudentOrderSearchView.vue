<script setup lang="ts">
import { RouterLink, RouterView } from 'vue-router'
import axios from 'axios'
import { ref, reactive } from 'vue';

// const deleteRow = (index: number) => {
//   admin_list.value.splice(index, 1)
// }

const onSubmit = () => {
  console.log(form.value)
}

const dialogFormVisible = ref(false)
const now_index = ref(0)

// const onAddItem = () => {
//     dialogFormVisible.value = true
//     // admin_list.value.push(admin)
// }

const new_order = (index: number) => {
    dialogFormVisible.value = true
    now_index.value = index
}

const submit_order = () => {
  console.log(seat)
//   order_list.value.push(order.value)
  dialogFormVisible.value = false
}

const form = ref(
    {
        "info": "电源",
        "starttime": "2024-04-01 07:50:00",
        "endtime": "2024-04-01 09:50:00"
    }
)

const order = ref(
    {
        "ostuid" :  "456456",
        "oseatid":  "123477",
        "oroomid": "321",
        "ostarttime":"2024-04-01 07:50:00",
        "oendtime": "2024-04-01 09:50:00"
    }
)

const seat = ref(
    {
        "ostuid" :  "456456",
        "oseatid":  "123477",
        "oroomid": "321",
        "ostarttime":"2024-04-01 07:50:00",
        "oendtime": "2024-04-01 09:50:00"
    }
)


const seat_list = ref(
    [
        {
            "sqrcodedata": null,
            "slongtitude": "99.456444",
            "sinfo": "附近有电源插座",
            "slatitude": "350.456456",
            "sroomid": "1231",
            "sid": "123",
            "status": "Free"
        },
        {
            "sqrcodedata": null,
            "slongtitude": "99.456444",
            "sinfo": "附近有电源插座",
            "slatitude": "350.456456",
            "sroomid": "1231",
            "sid": "1235",
            "status": "Free"
        }
    ]
)
</script>

<template>
    <h3>输入查询条件</h3>
    <el-form :model="form" label-width="auto" style="max-width: 600px">
        <el-form-item label="info">
          <el-input v-model="form.info" />
        </el-form-item>
        <el-form-item label="starttime">
          <el-input v-model="form.starttime" />
        </el-form-item>
        <el-form-item label="endtime">
          <el-input v-model="form.endtime" />
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="onSubmit">查找</el-button>
        </el-form-item>
    </el-form>
    <h3>可选座位</h3>
  <el-table :data="seat_list" style="width: 100%">
    <el-table-column fixed prop="sid" label="sid" width="150" />
    <el-table-column prop="sroomid" label="sroomid" width="120" />
    <el-table-column prop="slongtitude" label="slongtitude" width="120" />
    <el-table-column prop="slatitude" label="slatitude" width="120" />
    <el-table-column prop="sinfo" label="sinfo" width="120" />
    <el-table-column prop="sqrcodedata" label="sqrcodedata" width="120" />
    <el-table-column prop="status" label="status" width="350" />
    <el-table-column fixed="right" label="操作" width="120">
      <template #default="scope">
        <el-button
          link
          type="primary"
          size="small"
          @click.prevent="new_order(scope.$index)"
        >
          预定
        </el-button>
        <!-- <el-button
          link
          type="primary"
          size="small"
          @click.prevent="new_order(scope.$index)"
        >
          签到
        </el-button> -->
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