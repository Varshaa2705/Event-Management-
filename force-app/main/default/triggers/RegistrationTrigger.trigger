trigger RegistrationTrigger on Registration__c (after insert, after delete) {

    Set<Id> eventIds = new Set<Id>();

    if(Trigger.isInsert){
        for(Registration__c reg : Trigger.new){
            eventIds.add(reg.Event__c);

            
            Messaging.SingleEmailMessage mail = new Messaging.SingleEmailMessage();
            mail.setToAddresses(new String[]{reg.Email__c});
            mail.setSubject('Event Registration Confirmation');
            mail.setPlainTextBody('Thank you for registering!');
            Messaging.sendEmail(new Messaging.SingleEmailMessage[] { mail });
        }
    }

    if(Trigger.isDelete){
        for(Registration__c reg : Trigger.old){
            eventIds.add(reg.Event__c);
        }
    }

    
    if(!eventIds.isEmpty()){
        EventSeatManager.updateAvailableSeats(eventIds);
    }
}