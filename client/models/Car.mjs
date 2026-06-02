import dayjs from "dayjs";

export default function Car(id, model, letter, arriveDate=null, soldDate=null, matricula=null, userId=1, paid=0, sold_to=1, email, netValue) {
    this.id = id;
    this.model = model;
    this.letter=letter;
    this.arriveDate = arriveDate && dayjs(arriveDate);
    this.soldDate = soldDate && dayjs(soldDate);
    this.matricula = matricula;
    this.userId = userId;
    this.paid = paid;
    this.sold_to = sold_to;
    this.email = email;
    this.netValue = netValue;

    this.toJSON = () => {
        return {
            ...this,
            arriveDate: this.arriveDate ? this.arriveDate.format("YYYY-MM-DD") : null,
            soldDate: this.soldDate ? this.soldDate.format("YYYY-MM-DD") : null,
        };
    }
}