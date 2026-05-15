$(document).ready(function() {
    function adminViewModel() {
        var self = this;
        self.price_fluctuation_factor = ko.observable({"min": 0.9, "max": 1.25});
        // rates
        self.quickskip_rate_per_mi = ko.observable({"min": 0.5, "max": 0.825}); // Quickskip toll fee per mile
        self.flight_rate_per_mi = ko.observable({"min": 0.29, "max": 0.425}); // Flight costs per mile
        self.bus_rate_per_mi = ko.observable({"min": 0.1, "max": 0.18}); // Bus costs per mile

        // speed
        self.quickskip_mph = ko.observable(5000); 
        self.flight_mph = ko.observable(200);
        self.bus_mph = ko.observable(60);

        self.tickets = ko.observableArray([]);
        self.isLoading = ko.observable(false);
        self.formSelectData = ko.observable({});
        self.formData = ko.observable({})
        self.editMode = ko.observable(false);
        self.ticketToEdit = ko.observable(null);
        self.priceRange = ko.observable({min: 0, max: 0});
        self.estimatedTime = ko.observable({hours: 0, minutes: 0});
        
        self.calculate_arrival_time = function(departure_time, duration_hours, duration_minutes) {
            var departure = new Date(departure_time);
            departure.setHours(departure.getHours() + parseInt(duration_hours));
            departure.setMinutes(departure.getMinutes() + parseInt(duration_minutes));
            return departure.toLocaleString();
        };
        
        self.loadData = function() {
            self.isLoading(true);
            
            $.ajax({
                url: './admin/load-tickets',
                method: 'GET',
                data: {
                },
                dataType: 'json',
                success: function(response) {
                    var mapped = response.map(function(ticket) {
                        ticket.arrival_time = self.calculate_arrival_time(ticket.depart_time, ticket.est_hrs, ticket.est_mins);
                        ticket.formatted_depart_time = new Date(ticket.depart_time).toLocaleString();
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
                url: './admin/load-form-data',
                method: 'GET',
                dataType: 'json',
                success: function(response) {
                    self.formSelectData(response);
                }
            });
        };

        self.getTimeAndPrice = function() {
            $.ajax({
                url: './calculate-distance',
                method: 'GET',
                data: {
                    from: $("#from_town").val(),
                    to: $("#to_town").val()
                },
                dataType: 'json',
                success: function(response) {
                    switch ($("#travel_type").val()) {
                        case 'QST':
                            self.estimatedTime({"hours": Math.floor(response.distance / self.quickskip_mph()).toFixed(0), "minutes": ((response.distance / self.quickskip_mph() * 60) % 60).toFixed(0)});
                            self.priceRange({"min": (response.distance * self.quickskip_rate_per_mi().min * self.price_fluctuation_factor().min).toFixed(2), "max": (response.distance * self.quickskip_rate_per_mi().max * self.price_fluctuation_factor().max).toFixed(2)});
                            break;
                        case 'FLI':
                            self.estimatedTime({"hours": Math.floor(response.distance / self.flight_mph()).toFixed(0), "minutes": ((response.distance / self.flight_mph() * 60) % 60).toFixed(0)});
                            self.priceRange({"min": (response.distance * self.flight_rate_per_mi().min * self.price_fluctuation_factor().min).toFixed(2), "max": (response.distance * self.flight_rate_per_mi().max * self.price_fluctuation_factor().max).toFixed(2)});
                            break;
                        case 'BUS':
                            self.estimatedTime({"hours": Math.floor(response.distance / self.bus_mph()).toFixed(0), "minutes": ((response.distance / self.bus_mph() * 60) % 60).toFixed(0)});
                            self.priceRange({"min": (response.distance * self.bus_rate_per_mi().min * self.price_fluctuation_factor().min).toFixed(2), "max": (response.distance * self.bus_rate_per_mi().max * self.price_fluctuation_factor().max).toFixed(2)});
                            break;
                    }
                },
                error: function() {
                    self.res(null);
                }
            });
        }
        
        self.addTicket = function() {
            event.preventDefault();
            var fromTown = $("#from_town").val();
            var toTown = $("#to_town").val();
            var operator = $("#operator").val();
            var travelType = $("#travel_type").val();
            var departTime = $("#depart_time").val();
            var estHrs = $("#est_hrs").val();
            var estMins = $("#est_mins").val();
            var price = $("#price").val();
            var availableSeats = $("#available_seats").val();

            if (!fromTown || !toTown || !operator || !travelType || !departTime || estHrs === '' || estMins === '' || price === '' || availableSeats === '') {
                alert("Please fill in all fields.");
                return;
            }
            
            var data = {
                from_town: fromTown,
                to_town: toTown,
                operator: operator,
                travel_type: travelType,
                depart_time: departTime,
                est_hrs: estHrs,
                est_mins: estMins,
                price: price,
                available_seats: availableSeats
            };

            $.ajax({
                url: './admin/add-ticket',
                method: 'POST',
                contentType: 'application/json',
                data: JSON.stringify(data),
                dataType: 'json',
                success: function(response) {
                    if (response.status === 'success') {
                        // alert("Ticket added successfully.");
                        // reset form fields
                        $("#from_town").val('');
                        $("#to_town").val('');
                        $("#operator").val('');
                        $("#travel_type").val('');
                        $("#depart_time").val('');
                        $("#est_hrs").val('');
                        $("#est_mins").val('');
                        $("#price").val('');
                        $("#available_seats").val('');
                        $(".formModal").attr("aria-hidden", "true").hide();
                        self.loadData();
                    } else {
                        alert("Error adding ticket.");
                    }
                },
                error: function() {
                    alert("Error adding ticket.");
                }
            });
        };

        self.updateTicket = function() {
            event.preventDefault();
            var fromTown = $("#from_town").val();
            var toTown = $("#to_town").val();
            var operator = $("#operator").val();
            var travelType = $("#travel_type").val();
            var departTime = $("#depart_time").val();
            var estHrs = $("#est_hrs").val();
            var estMins = $("#est_mins").val();
            var price = $("#price").val();
            var availableSeats = $("#available_seats").val();
            var id = self.ticketToEdit().id;

            if (!fromTown || !toTown || !operator || !travelType || !departTime || estHrs === '' || estMins === '' || price === '' || availableSeats === '') {
                alert("Please fill in all fields.");
                return;
            }
            
            var data = {
                from_town: fromTown,
                to_town: toTown,
                operator: operator,
                travel_type: travelType,
                depart_time: departTime,
                est_hrs: estHrs,
                est_mins: estMins,
                price: price,
                available_seats: availableSeats,
                id: id
            };

            $.ajax({
                url: './admin/update-ticket',
                method: 'PATCH',
                contentType: 'application/json',
                data: JSON.stringify(data),
                dataType: 'json',
                success: function(response) {
                    if (response.status === 'success') {
                        // alert("Ticket updated successfully.");
                        self.editMode(false);
                        self.ticketToEdit(null);
                        $(".formModal").attr("aria-hidden", "true").hide();
                        self.loadData();
                    } else {
                        alert("Error updating ticket.");
                    }
                },
                error: function() {
                    alert("Error updating ticket.");
                }
            });
        };

        self.editTicket = function(ticket) {
            self.editMode(true);
            console.log("Editing ticket:", ticket);
            self.ticketToEdit(ticket);
            $('.formModal').attr('aria-hidden', 'false').show();
        }

        self.deleteTicket = function(ticket) {
            if (!confirm("Are you sure you want to delete this ticket?")) {
                return;
            }
            $.ajax({
                url: './admin/delete-ticket',
                method: 'DELETE',
                contentType: 'application/json',
                data: JSON.stringify({ id: ticket.id }),
                dataType: 'json',
                success: function(response) {
                    if (response.status === 'success') {
                        alert("Ticket deleted successfully.");
                        self.loadData();
                    } else {
                        alert("Error deleting ticket.");
                    }
                },
                error: function() {
                    alert("Error deleting ticket.");
                }
            });
        }

        self.closeModal = function() {
            self.editMode(false);
            self.ticketToEdit(null);
            $('.formModal').attr('aria-hidden', 'true').hide();
        }
        
        self.loadData();
        self.loadFormData();
    }
    ko.applyBindings(new adminViewModel());
});