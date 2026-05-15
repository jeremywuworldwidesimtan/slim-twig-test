$(document).ready(function() {
    function calculatorViewModel() {
        var self = this;
        self.price_fluctuation_factor = ko.observable({"min": 0.9, "max": 1.25});
        // rates
        self.quickskip_rate_per_mi = ko.observable({"min": 0.5, "max": 0.825}); // Quickskip toll fee per mile
        self.flight_rate_per_mi = ko.observable({"min": 0.29, "max": 0.425}); // Flight costs per mile
        self.bus_rate_per_mi = ko.observable({"min": 0.1, "max": 0.18}); // Bus costs per mile

        self.quickskip_mph = ko.observable(5000); 
        self.flight_mph = ko.observable(200);
        self.bus_mph = ko.observable(60);

        self.isLoading = ko.observable(false);
        self.towns = ko.observableArray([]);
        self.res = ko.observable(null);

        self.loadData = function() {
            self.isLoading(true);

            $.ajax({
                url: './load-data',
                method: 'GET',
                data: {
                    with_coords_only: true
                },
                dataType: 'json',
                success: function(response) {
                    self.towns(response);
                    self.isLoading(false);
                },
                error: function() {
                    self.isLoading(false);
                }
            });
        };

        $("#search_form").on('submit', function(e) {
            e.preventDefault();
            var fromCode = $("#from_dst").val();
            var toCode = $("#to_dst").val();
            console.log("Calculating distance from " + fromCode + " to " + toCode);

            if (!fromCode || !toCode) {
                alert("Please select both towns.");
                return false;
            }

            $.ajax({
                url: './calculate-distance',
                method: 'GET',
                data: {
                    from: fromCode,
                    to: toCode
                },
                dataType: 'json',
                success: function(response) {
                    response.distance_km = (response.distance * 1.60934).toFixed(2);
                    response.quickskip_time = {"hours": Math.floor(response.distance / self.quickskip_mph()).toFixed(0), "minutes": ((response.distance / self.quickskip_mph() * 60) % 60).toFixed(0)};
                    response.flight_time = {"hours": Math.floor(response.distance / self.flight_mph()).toFixed(0), "minutes": ((response.distance / self.flight_mph() * 60) % 60).toFixed(0)};
                    response.bus_time = {"hours": Math.floor(response.distance / self.bus_mph()).toFixed(0), "minutes": ((response.distance / self.bus_mph() * 60) % 60).toFixed(0)};
                    response.quickskip_cost = {"min": (response.distance * self.quickskip_rate_per_mi().min * self.price_fluctuation_factor().min).toFixed(2), "max": (response.distance * self.quickskip_rate_per_mi().max * self.price_fluctuation_factor().max).toFixed(2)};
                    response.flight_cost = {"min": (response.distance * self.flight_rate_per_mi().min * self.price_fluctuation_factor().min).toFixed(2), "max": (response.distance * self.flight_rate_per_mi().max * self.price_fluctuation_factor().max).toFixed(2)};
                    response.bus_cost = {"min": (response.distance * self.bus_rate_per_mi().min * self.price_fluctuation_factor().min).toFixed(2), "max": (response.distance * self.bus_rate_per_mi().max * self.price_fluctuation_factor().max).toFixed(2)};
                    self.res(response);
                },
                error: function() {
                    self.res(null);
                }
            });
        });
        self.loadData();
    }
    ko.applyBindings(new calculatorViewModel());
});