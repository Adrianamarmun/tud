import dayjs from "dayjs";

export default function SoldTo(id, billNum, soldTo, soldBy, soldDate=null) {
    this.id = id;
    this.soldTo = soldTo;
    this.soldBy = soldBy;
    this.billNum = billNum;
    this.soldDate = soldDate && dayjs(soldDate);
    
    this.toJSON = () => {
        return {
            ...this,
            soldDate: this.soldDate ? this.soldDate.format("YYYY-MM-DD") : null,
        };
    }
}