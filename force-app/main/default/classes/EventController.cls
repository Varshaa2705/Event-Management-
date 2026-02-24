public with sharing class EventController {

    @AuraEnabled(cacheable=true)
    public static List<Event__c> getAvailableEvents(){
        return [SELECT Id, Event_Name__c, Available_Seats__c
                FROM Event__c
                WHERE Available_Seats__c > 0];
    }
}