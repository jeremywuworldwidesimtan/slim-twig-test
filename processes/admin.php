<?php


$app->get('/admin', function () use ($app) {
	if (!isset($_SESSION['user'])) {
		$app->redirect('./login');
		exit;
	} else {
        $scripts = [
            "/assets/js/admin-ko.js"
        ];
        $app->view()->setData('scripts', $scripts);
        echo $app->view()->render('header.twig');
        echo $app->view()->render('admin.twig');
        echo $app->view()->render('footer.twig');
        exit;
    }
});

$app->get('/admin/load-tickets', function () use ($app) {
	global $db;

	$where_conds = [];

	if (count($where_conds) > 0) {
		$where_sql = "WHERE " . implode(" AND ", $where_conds);
	}

        $stm = $db->query("SELECT ti.*, t1.name AS from_town_name, t2.name AS to_town_name, o.name AS operator_name, tt.travel_type AS travel_type_name 
    FROM tickets ti JOIN town t1 ON ti.from_town = t1.code JOIN town t2 ON ti.to_town = t2.code 
    JOIN operator o ON ti.operator = o.code JOIN travel_type tt ON ti.travel_type = tt.code" . ($where_sql ?? ""));
	$res = $stm->fetchAll(PDO::FETCH_ASSOC);
	header('Content-Type: application/json; charset=utf-8');
	echo json_encode($res);
	exit;
});

$app->get('/admin/load-form-data', function () use ($app) {
	global $db;

	$retval = array();
    // get town with coords
    $stm = $db->query("SELECT code, name FROM town WHERE x_coords IS NOT NULL AND y_coords IS NOT NULL ORDER BY name ASC");
    $retval['towns'] = $stm->fetchAll(PDO::FETCH_ASSOC);

    // get operators
    $stm = $db->query("SELECT code, name FROM operator ORDER BY name ASC");
    $retval['operators'] = $stm->fetchAll(PDO::FETCH_ASSOC);

    // get travel types
    $stm = $db->query("SELECT code, travel_type FROM travel_type ORDER BY travel_type ASC");
    $retval['travel_types'] = $stm->fetchAll(PDO::FETCH_ASSOC);

	header('Content-Type: application/json; charset=utf-8');
	echo json_encode($retval);
	exit;
});

$app->post('/admin/add-ticket', function () use ($app) {
    global $db;

    $data = json_decode($app->request()->getBody(), true);

    $stm = $db->prepare("INSERT INTO tickets (from_town, to_town, operator, travel_type, depart_time, est_hrs, est_mins, price, available_seats) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)");
    $stm->execute([
        $data['from_town'],
        $data['to_town'],
        $data['operator'],
        $data['travel_type'],
        $data['depart_time'],
        $data['est_hrs'],
        $data['est_mins'],
        $data['price'],
        $data['available_seats']
    ]);

    header('Content-Type: application/json; charset=utf-8');
    echo json_encode(['status' => 'success']);
    exit;
});

$app->patch('/admin/update-ticket', function () use ($app) {
    global $db;

    $data = json_decode($app->request()->getBody(), true);

    $stm = $db->prepare("UPDATE tickets SET from_town = ?, to_town = ?, operator = ?, travel_type = ?, depart_time = ?, est_hrs = ?, est_mins = ?, price = ?, available_seats = ? WHERE id = ?");
    $stm->execute([
        $data['from_town'],
        $data['to_town'],
        $data['operator'],
        $data['travel_type'],
        $data['depart_time'],
        $data['est_hrs'],
        $data['est_mins'],
        $data['price'],
        $data['available_seats'],
        $data['id']
    ]);

    header('Content-Type: application/json; charset=utf-8');
    echo json_encode(['status' => 'success']);
    exit;
});

$app->delete('/admin/delete-ticket', function () use ($app) {
    global $db;

    $data = json_decode($app->request()->getBody(), true);

    $stm = $db->prepare("DELETE FROM tickets WHERE id = ?");
    $stm->execute([$data['id']]);

    header('Content-Type: application/json; charset=utf-8');
    echo json_encode(['status' => 'success']);
    exit;
});