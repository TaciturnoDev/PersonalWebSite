<?php
declare(strict_types=1);

/* ================================
   CONFIGURAÇÕES GERAIS
================================ */

// AMBIENTE
// true  = desenvolvimento local
// false = produção
$DEV_MODE = true;

// ORIGENS PERMITIDAS (produção)
$allowedOrigins = [
    "https://seusite.com"
];

// EMAIL DESTINO
$DEST_EMAIL = "mathdev.0369@gmail.com";

// ================================
// BLOQUEIA ACESSO DIRETO VIA URL
// ================================
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(403);
    exit("Acesso direto não permitido.");
}

// ================================
// VALIDA ORIGIN (somente produção)
// ================================
if (!$DEV_MODE) {
    if (!isset($_SERVER["HTTP_ORIGIN"]) ||
        !in_array($_SERVER["HTTP_ORIGIN"], $allowedOrigins)) {
        http_response_code(403);
        exit("Origem não autorizada.");
    }
}

// ================================
// SANITIZAÇÃO DE DADOS
// ================================
$nome  = trim(filter_input(INPUT_POST, 'nome', FILTER_SANITIZE_SPECIAL_CHARS));
$email = filter_input(INPUT_POST, 'email', FILTER_VALIDATE_EMAIL);
$msg   = trim(filter_input(INPUT_POST, 'mensagem', FILTER_SANITIZE_SPECIAL_CHARS));

if (!$nome || !$email || !$msg) {
    http_response_code(400);
    exit("Dados inválidos.");
}

// ================================
// PHPMailer
// ================================
use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

// ajuste o caminho conforme sua estrutura
require __DIR__ . "/PHPMailer/Exception.php";
require __DIR__ . "/PHPMailer/PHPMailer.php";
require __DIR__ . "/PHPMailer/SMTP.php";

$mail = new PHPMailer(true);

try {

    /* ================================
       CONFIG SMTP (GMAIL)
    ================================ */
    $mail->isSMTP();
    $mail->Host       = "smtp.gmail.com";
    $mail->SMTPAuth   = true;
    $mail->Username   = "mathdev.0369@gmail.com";
    $mail->Password   = "SENHA_DE_APP_AQUI";
    $mail->SMTPSecure = PHPMailer::ENCRYPTION_STARTTLS;
    $mail->Port       = 587;
    $mail->CharSet    = "UTF-8";

    /* ================================
       REMETENTE
       (Gmail exige que seja o mesmo)
    ================================ */
    $mail->setFrom("mathdev.0369@gmail.com", "Site Taciturno");
    $mail->addReplyTo($email, $nome);

    /* DESTINO */
    $mail->addAddress($DEST_EMAIL);

    /* CONTEÚDO */
    $mail->isHTML(false);
    $mail->Subject = "Contato pelo site - {$nome}";
    $mail->Body =
"Novo contato recebido pelo site:

Nome: {$nome}
Email: {$email}

Mensagem:
{$msg}
";

    $mail->send();

    echo "Mensagem enviada com sucesso.";

} catch (Exception $e) {
    http_response_code(500);
    echo "Erro ao enviar mensagem.";
}
