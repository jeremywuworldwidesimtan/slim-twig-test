$(document).ready(function() {
    function indexViewModel() {
        var self = this;
        self.isLoading = ko.observable(false);
        self.towns = ko.observableArray([]);
        self.searchQuery = ko.observable('');
        self.sort_population = ko.observable('');
        self.sort_name = ko.observable('');

        self.formatNumber = function(num) {
            return Number(num).toLocaleString();
        };

        self.loadData = function() {
            self.isLoading(true);

            $.ajax({
                url: './load-data',
                method: 'GET',
                data: {
                    search: self.searchQuery()
                },
                dataType: 'json',
                success: function(response) {
                    var mapped = response.map(function(town) {
                        town.formattedPopulation = self.formatNumber(town.population);
                        return town;
                    });

                    self.towns(mapped);
                    self.isLoading(false);
                },
                error: function() {
                    self.isLoading(false);
                }
            });
        };

        $('#search_form').on('submit', function(e) {
            e.preventDefault();
            self.loadData();

            // Important: prevents normal form reload
            return false;
        });
        
        self.sortByName = function() {
            console.log("sortByName clicked");

            if (self.sort_name() === 'asc') {
                self.sort_name('desc');
            } else if (self.sort_name() === 'desc') {
                self.sort_name('');
            } else {
                self.sort_name('asc');
            }

            if (self.sort_name() === 'asc') {
                self.towns.sort(function(a, b) {
                    return String(ko.unwrap(a.name) || '').trim().toLowerCase()
                        .localeCompare(String(ko.unwrap(b.name) || '').trim().toLowerCase());
                });
            } else if (self.sort_name() === 'desc') {
                self.towns.sort(function(a, b) {
                    return String(ko.unwrap(b.name) || '').trim().toLowerCase()
                        .localeCompare(String(ko.unwrap(a.name) || '').trim().toLowerCase());
                });
            } else {
                self.loadData();
            }
        };

        self.sortByPopulation = function() {
            if (self.sort_population() === 'asc') {
                self.sort_population('desc');
            } else if (self.sort_population() === 'desc') {
                self.sort_population('');
            } else {
                self.sort_population('asc');
            }

            if (self.sort_population() === 'asc') {
                self.towns.sort(function(a, b) {
                    return Number(ko.unwrap(a.population)) - Number(ko.unwrap(b.population));
                });
            } else if (self.sort_population() === 'desc') {
                self.towns.sort(function(a, b) {
                    return Number(ko.unwrap(b.population)) - Number(ko.unwrap(a.population));
                });
            } else {
                self.loadData();
            }
        };

        
        $('#search_form').on('submit', function(e) {
            e.preventDefault();
            self.loadData();
        });

        self.loadData();
    }
    ko.applyBindings(new indexViewModel());
});