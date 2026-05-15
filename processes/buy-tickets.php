<?php
$app->get('/buy-tickets', function () use ($app) {
    $scripts = [
        "/assets/js/buy-tickets-ko.js"
    ];
    $app->view()->setData('scripts', $scripts);
    echo $app->view()->render('header.twig');
    echo $app->view()->render('buy-tickets.twig');
    echo $app->view()->render('footer.twig');
    exit;

});

$app->get('/buy-tickets/load-tickets', function () use ($app) {
	global $db;

	$where_conds = [];

	$from_town = $app->request()->get('from_town');

	if ($from_town !== null && $from_town !== '') {
		$where_conds[] = "ti.from_town = " . $db->quote($from_town);
	}

	$to_town = $app->request()->get('to_town');
	if ($to_town !== null && $to_town !== '') {
		$where_conds[] = "ti.to_town = " . $db->quote($to_town);
	}

	$travel_type = $app->request()->get('travel_type');
	if ($travel_type !== null && $travel_type !== '') {
		$where_conds[] = "ti.travel_type = " . $db->quote($travel_type);
	}

	$depart_date = $app->request()->get('depart_date');
	if ($depart_date !== null && $depart_date !== '') {
		$where_conds[] = "DATE(ti.depart_time) = " . $db->quote($depart_date);
	}

	if (count($where_conds) > 0) {
		$where_sql = "WHERE " . implode(" AND ", $where_conds);
		// header('Content-Type: application/json; charset=utf-8');
		// echo json_encode($where_sql);
		// exit;
	}

	$query = "SELECT ti.*, t1.name AS from_town_name, t2.name AS to_town_name, o.name AS operator_name, tt.travel_type AS travel_type_name 
    FROM tickets ti JOIN town t1 ON ti.from_town = t1.code JOIN town t2 ON ti.to_town = t2.code 
    JOIN operator o ON ti.operator = o.code JOIN travel_type tt ON ti.travel_type = tt.code " . ($where_sql ?? "") . " ORDER BY ti.depart_time ASC";

    $stm = $db->query($query);
	$res = $stm->fetchAll(PDO::FETCH_ASSOC);
	header('Content-Type: application/json; charset=utf-8');
	echo json_encode($res);
	exit;
});

$app->get('/buy-tickets/load-form-data', function () use ($app) {
	global $db;

	$retval = array();
    // get town with coords
    $stm = $db->query("SELECT code, name FROM town WHERE x_coords IS NOT NULL AND y_coords IS NOT NULL ORDER BY name ASC");
    $retval['towns'] = $stm->fetchAll(PDO::FETCH_ASSOC);

	// append an "All" option for town selection
	array_unshift($retval['towns'], ['code' => '', 'name' => 'All']);

    // get travel types
    $stm = $db->query("SELECT code, travel_type FROM travel_type ORDER BY travel_type ASC");
    $retval['travel_types'] = $stm->fetchAll(PDO::FETCH_ASSOC);
    // append an "All" option for travel type selection
    array_unshift($retval['travel_types'], ['code' => '', 'travel_type' => 'All']);

	header('Content-Type: application/json; charset=utf-8');
	echo json_encode($retval);
	exit;
});