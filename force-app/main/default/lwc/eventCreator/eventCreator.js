import { LightningElement } from 'lwc';
import { createRecord } from 'lightning/uiRecordApi';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';

export default class EventCreator extends LightningElement {

    eventName;
    eventDate;
    location;
    maxCapacity;

    handleNameChange(event) {
        this.eventName = event.target.value;
    }

    handleDateChange(event) {
        this.eventDate = event.target.value;
    }

    handleLocationChange(event) {
        this.location = event.target.value;
    }

    handleCapacityChange(event) {
        this.maxCapacity = event.target.value;
    }

    createEvent() {

        const fields = {
            Event_Name__c: this.eventName,
            Event_Date__c: this.eventDate,
            Location__c: this.location,
            Maximum_Capacity__c: this.maxCapacity,
            Available_Seats__c: this.maxCapacity
        };

        const recordInput = { apiName: 'Event__c', fields };

        createRecord(recordInput)
            .then(() => {
                this.dispatchEvent(
                    new ShowToastEvent({
                        title: 'Success',
                        message: 'Event Created Successfully!',
                        variant: 'success'
                    })
                );
            })
            .catch(error => {
                console.error(error);
            });
    }
}