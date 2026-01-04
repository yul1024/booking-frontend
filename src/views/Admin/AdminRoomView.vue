<script setup lang="ts">
import { RouterLink, RouterView } from 'vue-router'
import axios from 'axios'
import { ref, reactive } from 'vue';

const deleteRow = (index: number) => {
  room_list.value.splice(index, 1)
}

const now_index = ref(0)
const dialogFormVisible = ref(false)
const roomuse_dialogFormVisible = ref(false)
const seatlevel_dialogFormVisible = ref(false)

const onAddItem = () => {
    dialogFormVisible.value = true
}

const editRoomUse = (index: number) => {
    console.log(index)
    now_index.value = index
    roomuse_dialogFormVisible.value = true
    room_use.value.rid = room_list.value[index].rid
    room_list.value[index].ruse = room_use.value.ruse
    console.log(room_use.value)
}

const submit_roomuse = () => {
    room_list.value[now_index.value].ruse = room_use.value.ruse
    console.log(room_use.value)
    roomuse_dialogFormVisible.value = false
    room_use.value.ruse = ""
}

const editSeatLevel = (index: number) => {
    console.log(index)
    // now_index.value = index
    seatlevel_dialogFormVisible.value = true
}

const submit_seatlevle = () => {
    console.log(seat_level.value)
    seatlevel_dialogFormVisible.value = false
}

const submit_admin = () => {
  console.log(room)
  room_list.value.push(room.value)
  dialogFormVisible.value = false
}


const room = ref({
    rid: "123",
    rclassnum: "105",
    rcapacity: "60",
    ropentime: "00:00:00",
    rclosetime: "23:00:00",
    ruse: "Free",
    ruseseat: "0",
    rserveseat: "50",
    rbuildnum: "JA"  
})

const room_use = ref(
    {
        "rid": "",
        "ruse": ""
    }
)

const seat_level = ref(
    {
        "level": ""
    }
)

const room_list = ref(
    [
    {
        "ruse": "Free",
        "rcapacity": "89",
        "rserveseat": "60",
        "rclosetime": "Thu Jan 01 17:00:00 CST 1970",
        "rbuildnum": "A",
        "ropentime": "Thu Jan 01 10:45:00 CST 1970",
        "ruseseat": "22",
        "rid": "11651",
        "rclassnum": "A302",
    },
    {
        "ruse": "Meeting",
        "rcapacity": "40",
        "rserveseat": "23",
        "rclosetime": "Thu Jan 01 23:59:00 CST 1970",
        "rbuildnum": "A",
        "ropentime": "Thu Jan 01 00:01:00 CST 1970",
        "ruseseat": "0",
        "rid": "12478",
        "rclassnum": "A407",
    }
]
)
</script>

<template>
  <el-table :data="room_list" style="width: 100%">
    <el-table-column fixed prop="rid" label="rid" width="150" />
    <el-table-column prop="rclassnum" label="rclassnum" width="120" />
    <el-table-column prop="rcapacity" label="rcapacity" width="120" />
    <el-table-column prop="ropentime" label="ropentime" width="200" />
    <el-table-column prop="rclosetime" label="rclosetime" width="200" />
    <el-table-column prop="ruse" label="ruse" width="120" />
    <el-table-column prop="ruseseat" label="ruseseat" width="120" />
    <el-table-column prop="rserveseat" label="rserveseat" width="120" />
    <el-table-column prop="rbuildnum" label="rbuildnum" width="120" />
    <el-table-column fixed="right" label="操作" width="350">
      <template #default="scope">
        <el-button
          link
          type="primary"
          size="small"
          @click.prevent="editRoomUse(scope.$index)"
        >
          设置自习室用途
        </el-button>
        <el-button
          link
          type="primary"
          size="small"
          @click.prevent="editSeatLevel(scope.$index)"
        >
            设置座位管理策略
        </el-button>
        <el-button
          link
          type="primary"
          size="small"
          @click.prevent="deleteRow(scope.$index)"
        >
          删除自习室
        </el-button>
      </template>
    </el-table-column>
  </el-table>
  <el-button class="mt-4" style="width: 100%" @click="onAddItem">
    添加自习室
  </el-button>

  <el-dialog v-model="dialogFormVisible" title="添加自习室信息" width="500">
    <el-form :model="room">
      <el-form-item label="rid" label-width="140px">
        <el-input v-model="room.rid" autocomplete="off" />
      </el-form-item>
      <el-form-item label="rclassnum" label-width="140px">
        <el-input v-model="room.rclassnum" autocomplete="off" />
      </el-form-item>
      <el-form-item label="rcapacity" label-width="140px">
        <el-input v-model="room.rcapacity" autocomplete="off" />
      </el-form-item>
      <el-form-item label="ropentime" label-width="140px">
        <el-input v-model="room.ropentime" autocomplete="off" />
      </el-form-item>
      <el-form-item label="rclosetime" label-width="140px">
        <el-input v-model="room.rclosetime" autocomplete="off" />
      </el-form-item>
      <el-form-item label="ruse" label-width="140px">
        <el-input v-model="room.ruse" autocomplete="off" />
      </el-form-item>
      <el-form-item label="ruseseat" label-width="140px">
        <el-input v-model="room.ruseseat" autocomplete="off" />
      </el-form-item>
      <el-form-item label="rserveseat" label-width="140px">
        <el-input v-model="room.rserveseat" autocomplete="off" />
      </el-form-item>
      <el-form-item label="rbuildnum" label-width="140px">
        <el-input v-model="room.rbuildnum" autocomplete="off" />
      </el-form-item>
    </el-form>
    <template #footer>
      <div class="dialog-footer">
        <el-button @click="dialogFormVisible = false">取消</el-button>
        <el-button type="primary" @click="submit_admin">
          提交
        </el-button>
      </div>
    </template>
  </el-dialog>

  <el-dialog v-model="roomuse_dialogFormVisible" title="设定自习室用途" width="500">
    <el-form :model="room_use">
      <el-form-item label="用途" label-width="140px">
        <el-select v-model="room_use.ruse" placeholder="请选择一个用途">
          <el-option label="Class" value="Class" />
          <el-option label="Free" value="Free" />
          <el-option label="Close" value="Close" />
          <el-option label="Meeting" value="Meeting" />
        </el-select>
      </el-form-item>
    </el-form>
    <template #footer>
      <div class="dialog-footer">
        <el-button @click="roomuse_dialogFormVisible = false">取消</el-button>
        <el-button type="primary" @click="submit_roomuse">
          提交
        </el-button>
      </div>
    </template>
  </el-dialog>

  <el-dialog v-model="seatlevel_dialogFormVisible" title="设定座位管理策略" width="500">
    <el-form :model="seat_level">
      <el-form-item label="等级" label-width="140px">
        <el-select v-model="seat_level.level" placeholder="请选择一个等级">
          <el-option label="收紧" value="1" />
          <el-option label="正常" value="2" />
          <el-option label="放宽" value="3" />
        </el-select>
      </el-form-item>
    </el-form>
    <template #footer>
      <div class="dialog-footer">
        <el-button @click="roomuse_dialogFormVisible = false">取消</el-button>
        <el-button type="primary" @click="submit_seatlevle">
          提交
        </el-button>
      </div>
    </template>
  </el-dialog>
</template>

<style scoped>

</style>