import { LightningElement, wire } from 'lwc';
import getAvailableEvents from '@salesforce/apex/EventController.getAvailableEvents';
import { createRecord } from 'lightning/uiRecordApi';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';

export default class EventRegistration extends LightningElement {

    events;
    selectedEventId;
    participantName;
    email;

    @wire(getAvailableEvents)
    wiredEvents({ error, data }) {
        if (data) {
            this.events = data;
        } else if (error) {
            console.error(error);
        }
    }

    handleSelect(event) {
        this.selectedEventId = event.target.dataset.id;
    }

    handleNameChange(event) {
        this.participantName = event.target.value;
    }

    handleEmailChange(event) {
        this.email = event.target.value;
    }

    register() {

        const fields = {
            Participant_Name__c: this.participantName,
            Email__c: this.email,
            Event__c: this.selectedEventId,
            Registration_Status__c: 'Confirmed'
        };

        const recordInput = { apiName: 'Registration__c', fields };

        createRecord(recordInput)
            .then(() => {
                this.dispatchEvent(
                    new ShowToastEvent({
                        title: 'Success',
                        message: 'Registration Successful!',
                        variant: 'success'
                    })
                );
                this.selectedEventId = null;
            })
            .catch(error => {
                console.error(error);
            });
    }
}