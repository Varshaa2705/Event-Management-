public class EventSeatManager {

    public static void updateAvailableSeats(Set<Id> eventIds) {
        
        List<Event__c> events = [SELECT Id, Maximum_Capacity__c,
                                 (SELECT Id FROM Registrations__r)
                                 FROM Event__c
                                 WHERE Id IN :eventIds];
        
        for(Event__c ev : events) {
            Integer totalRegs = ev.Registrations__r.size();
            ev.Available_Seats__c = ev.Maximum_Capacity__c - totalRegs;
        }
        
        update events;
    }
}