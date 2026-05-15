<?php
session_start();
include_once '_base.php';

require 'vendor/autoload.php';

$app = new \Slim\Slim([
    'view' => new \Slim\Views\Twig()
]);

$app->hook('slim.before.dispatch', function() use ($app) {
	$user = null;
	if (isset($_SESSION['user'])) $user = $_SESSION['user'];
	$app->view()->setData('session_user', $user ? $user : null);
});

function login($username, $password) {
    global $db;
    try {
        $stm = $db->prepare("SELECT * FROM user WHERE username = :username AND password = SHA2(:password, 256)");
        $stm->execute([':username' => $username, ':password' => $password]);
        $user = $stm->fetch(PDO::FETCH_ASSOC);
        return $user;
    } catch (PDOException $e) {
        error_log("Database error during login: " . $e->getMessage());
        return false;
    }
}

$app->get('/', function () use ($app) {
    $scripts = [
		"/assets/js/index-ko.js"
	];
	$app->view()->setData('scripts', $scripts);
	echo $app->view()->render('header.twig');
	echo $app->view()->render('index.twig');
	echo $app->view()->render('footer.twig');
	exit;
});

$app->get('/calculator', function () use ($app) {
    $scripts = [
		"/assets/js/calc-ko.js"
	];
	$app->view()->setData('scripts', $scripts);
	echo $app->view()->render('header.twig');
	echo $app->view()->render('calculator.twig');
	echo $app->view()->render('footer.twig');
	exit;
});

$app->get('/login', function () use ($app) {
	if (isset($_SESSION['user'])) {
		$app->redirect('./admin');
		exit;
	}
	echo $app->view()->render('header.twig');
	echo $app->view()->render('login.twig');
	echo $app->view()->render('footer.twig');
	exit;
});

$app->get('/logout', function () use ($app) {
	if (isset($_SESSION['user'])) {
		session_destroy();
		$app->redirect('./');
		exit;
	}
});

$app->post('/login', function () use ($app) {
	$username = $app->request()->post('username');
	$password = $app->request()->post('password');

	$user_info = login($username, $password);
	if (count($user_info) > 0) {
		$username = $user_info["username"];
		$_SESSION['user'] = $username;
		$app->redirect('./admin');
	} else {
		echo $app->view()->render('header.twig');
		echo $app->view()->render('login.twig', ['error' => 'Invalid username or password']);
		echo $app->view()->render('footer.twig');
		exit;
	}
});
	
$app->get('/load-data', function () use ($app) {
	global $db;

	$where_conds = [];
	$with_coords_only = $app->request()->get('with_coords_only');
	if ($with_coords_only) {
		$where_conds[] = "x_coords IS NOT NULL AND y_coords IS NOT NULL";
	}
	$search_term = trim($app->request()->get('search'));
	if ($search_term) {
		$escaped_term = '%' . str_replace('%', '\\%', $search_term) . '%';
		$where_conds[] = "name LIKE '" . $escaped_term . "' or code LIKE '" . $escaped_term . "'";
	}

	if (count($where_conds) > 0) {
		$where_sql = "WHERE " . implode(" AND ", $where_conds);
	}

    $stm = $db->query("SELECT code, name, province, population FROM town " . ($where_sql ?? "") . " ORDER BY name ASC");
	$res = $stm->fetchAll(PDO::FETCH_ASSOC);
	header('Content-Type: application/json; charset=utf-8');
	echo json_encode($res);
	exit;
});

$app->get('/calculate-distance', function () use ($app) {
	// Assume one unit is 1 mile
	global $db;

	$from_code = $app->request()->get('from');
	$to_code = $app->request()->get('to');

	if (!$from_code || !$to_code) {
		http_response_code(400);
		echo json_encode(['error' => 'Both "from" and "to" parameters are required']);
		exit;
	}

	if ($from_code === $to_code) {
		header('Content-Type: application/json; charset=utf-8');
		echo json_encode(['distance' => 0]);
		exit;
	}

	$stm = $db->prepare("SELECT code, name, x_coords, y_coords FROM town WHERE code IN (:from, :to)");
	$stm->execute([':from' => $from_code, ':to' => $to_code]);
	$towns = $stm->fetchAll(PDO::FETCH_ASSOC);

	if (count($towns) != 2) {
		http_response_code(404);
		echo json_encode(['error' => 'One or both town codes not found']);
		exit;
	}

	function calculateDistance($x1, $y1, $x2, $y2) {
		return sqrt(pow($x2 - $x1, 2) + pow($y2 - $y1, 2));
	}

	$distance = calculateDistance($towns[0]['x_coords'], $towns[0]['y_coords'], $towns[1]['x_coords'], $towns[1]['y_coords']);
	// round off to 2 decimal places
	$distance = round($distance, 2);

	header('Content-Type: application/json; charset=utf-8');
	echo json_encode(['distance' => $distance]);
	exit;
});

# Autoload Routes
//require 'common.php';
$dir = new DirectoryIterator(dirname(__FILE__)."/processes/");
foreach ($dir as $fileinfo) {
	if (!$fileinfo->isDot()) {
	include_once($fileinfo->getPath()."/".$fileinfo->getFilename());
	}
}

$app->run();