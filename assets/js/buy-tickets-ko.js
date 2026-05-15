$(document).ready(function() {
    function buyTicketsViewModel() {
        var self = this;
        self.isLoading = ko.observable(false);

        self.tickets = ko.observableArray([]);
        self.formData = ko.observable({});
        self.formSelectData = ko.observable({});
        
        self.loadData = function() {
            self.isLoading(true);
            
            $.ajax({
                url: './buy-tickets/load-tickets',
                method: 'GET',
                data: {
                },
                dataType: 'json',
                success: function(response) {
                    var mapped = response.map(function(ticket) {
                        ticket.formatted_depart_time = new Date(ticket.depart_time).toLocaleString("en-GB", {
                            year: 'numeric',
                            month: 'short',
                            day: 'numeric',
                            hour: '2-digit',
                            minute: '2-digit'
                        });
                        return ticket;
                    });
                    self.tickets(mapped);
                    self.isLoading(false);
                },
                error: function() {
                    self.isLoading(false);
                }
            });
        };

        self.loadFormData = function() {
            $.ajax({
                url: './buy-tickets/load-form-data',
                method: 'GET',
                dataType: 'json',
                success: function(response) {
                    self.formSelectData(response);
                }
            });
        };

        self.searchTickets = function() {
            self.isLoading(true);
            var fromTown = $("#from_town").val();
            var toTown = $("#to_town").val();
            var travelType = $("#travel_type").val();
            var departDate = $("#depart_date").val();
            $.ajax({
                url: './buy-tickets/load-tickets',
                method: 'GET',
                data: {
                    from_town: fromTown,
                    to_town: toTown,
                    travel_type: travelType,
                    depart_date: departDate
                },
                dataType: 'json',
                success: function(response) {
                    var mapped = response.map(function(ticket) {
                        ticket.formatted_depart_time = new Date(ticket.depart_time).toLocaleString("en-GB", {
                            year: 'numeric',
                            month: 'short',
                            day: 'numeric',
                            hour: '2-digit',
                            minute: '2-digit'
                        });
                        return ticket;
                    });
                    self.tickets(mapped);
                    self.isLoading(false);
                },
                error: function() {
                    self.isLoading(false);
                }
            });
        };

        self.resetTickets = function() {
            $("#from_town").val('');
            $("#to_town").val('');
            $("#travel_type").val('');
            $("#depart_date").val('');
            self.loadData();
        };
    
        self.loadData();
        self.loadFormData();
    }
    ko.applyBindings(new buyTicketsViewModel());
});